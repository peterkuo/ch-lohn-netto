/* Single-Engine calc.js backed by CalculatorKit + CalculatorDescriptor (ch-lohn-netto).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.chLohnNettoCalc = api;
  // Expose top-level legacy globals for classic browser scripts (app.js).
  if (typeof window !== 'undefined') {
    for (const [k, v] of Object.entries(api)) {
      if (!(k in window)) window[k] = v;
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('ch-lohn-netto: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);
  const PRIMARY_RULE_SET = DESC.ruleSets[0];
  const PARAMS = DESC.params[PRIMARY_RULE_SET.paramsRef];

  const LAW_META = Object.freeze({
    ruleSetId: PRIMARY_RULE_SET.id,
    region: DESC.LAW_META.region,
    jurisdiction: DESC.LAW_META.jurisdiction,
    taxYear: DESC.LAW_META.taxYear,
    effectiveFrom: DESC.LAW_META.effectiveFrom,
    effectiveTo: DESC.LAW_META.effectiveTo,
    reviewDue: DESC.LAW_META.reviewDue,
    authority: DESC.LAW_META.authority,
    officialUrl: DESC.LAW_META.officialUrl,
    checkedAt: DESC.LAW_META.checkedAt,
    currency: DESC.format.currency,
    timeZone: DESC.LAW_META.timeZone
  });

  const STORAGE_KEYS = Object.freeze({
    legacyStateV1: 'ch-lohn-netto.state.v1',
    stateV2: 'ch-lohn-netto.state.v2',
    language: 'ch-lohn-netto.language'
  });

  // Statutory constants derived directly from compiled descriptor params (zero drift).
  const AHV_IV_EO_RATE = Number(PARAMS.ahvIvEoBps) / 10000;
  const ALV_RATE = Number(PARAMS.alvBps) / 10000;
  const ALV_CAP = Number(PARAMS.alvCap) / 100;
  const UVG_CAP = Number(PARAMS.uvgCap) / 100;

  const BVG_ENTRY_THRESHOLD = Number(PARAMS.bvgEntryThreshold) / 100;
  const BVG_COORD_DEDUCTION = Number(PARAMS.bvgCoordDeduction) / 100;
  const BVG_UPPER_LIMIT = Number(PARAMS.bvgUpperLimit) / 100;
  const BVG_MIN_COORD = Number(PARAMS.bvgMinCoord) / 100;
  const BVG_MAX_COORD = Number(PARAMS.bvgMaxCoord) / 100;

  const BVG_AGE_BANDS = Object.freeze(
    Object.fromEntries(
      Object.entries(PARAMS.bvgAgeBandTable).map(([k, v]) => [k, Number(v.totalBps) / 10000])
    )
  );

  const VALID_BASES = new Set(['annual', 'monthly12', 'monthly13']);
  const VALID_PLANS = new Set(['obligatorium', 'ueberobligatorium', 'under25']);

  const DEFAULT_EVAL_DATE = '2026-06-01';

  const DEFAULT_CONFIG = Object.freeze({
    schemaVersion: 1,
    annualGross: 96000,
    basis: 'annual',
    ageBand: '35-44',
    bvgPlan: 'obligatorium',
    nbuEnabled: true,
    nbuRate: 0.8,
    ktgEnabled: true,
    ktgRate: 0.5
  });

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function minorToChf(val) {
    return Number(val) / 100;
  }

  function normalizeConfig(raw = {}) {
    const rawObj = raw && typeof raw === 'object' ? raw : {};
    const grossNum = Number(rawObj.annualGross);
    const nbuNum = Number(rawObj.nbuRate);
    const ktgNum = Number(rawObj.ktgRate);
    return {
      schemaVersion: 1,
      annualGross: Number.isFinite(grossNum) ? Math.round(clamp(grossNum, 0, 1000000)) : DEFAULT_CONFIG.annualGross,
      basis: VALID_BASES.has(rawObj.basis) ? rawObj.basis : DEFAULT_CONFIG.basis,
      ageBand: Object.hasOwn(BVG_AGE_BANDS, rawObj.ageBand) ? rawObj.ageBand : DEFAULT_CONFIG.ageBand,
      bvgPlan: VALID_PLANS.has(rawObj.bvgPlan) ? rawObj.bvgPlan : DEFAULT_CONFIG.bvgPlan,
      nbuEnabled: typeof rawObj.nbuEnabled === 'boolean' ? rawObj.nbuEnabled : DEFAULT_CONFIG.nbuEnabled,
      nbuRate: Number.isFinite(nbuNum) ? Math.round(clamp(nbuNum, 0, 5) * 100) / 100 : DEFAULT_CONFIG.nbuRate,
      ktgEnabled: typeof rawObj.ktgEnabled === 'boolean' ? rawObj.ktgEnabled : DEFAULT_CONFIG.ktgEnabled,
      ktgRate: Number.isFinite(ktgNum) ? Math.round(clamp(ktgNum, 0, 5) * 100) / 100 : DEFAULT_CONFIG.ktgRate
    };
  }

  function toEngineInput(config) {
    return {
      annualGross: config.annualGross.toFixed(2),
      basis: config.basis,
      ageBand: config.ageBand,
      bvgPlan: config.bvgPlan,
      nbuEnabled: config.nbuEnabled,
      nbuRate: config.nbuRate.toFixed(2),
      ktgEnabled: config.ktgEnabled,
      ktgRate: config.ktgRate.toFixed(2)
    };
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    if (raw.schemaVersion !== 2) return false;
    if (typeof raw.annualGross !== 'number' || !Number.isFinite(raw.annualGross) || raw.annualGross < 0 || raw.annualGross > 1000000) return false;
    if (!VALID_BASES.has(raw.basis)) return false;
    if (!Object.hasOwn(BVG_AGE_BANDS, raw.ageBand)) return false;
    if (!VALID_PLANS.has(raw.bvgPlan)) return false;
    if (typeof raw.nbuEnabled !== 'boolean' || typeof raw.ktgEnabled !== 'boolean') return false;
    if (typeof raw.nbuRate !== 'number' || !Number.isFinite(raw.nbuRate) || raw.nbuRate < 0 || raw.nbuRate > 5) return false;
    if (typeof raw.ktgRate !== 'number' || !Number.isFinite(raw.ktgRate) || raw.ktgRate < 0 || raw.ktgRate > 5) return false;
    return true;
  }

  function evaluateStrict(rawInput, options = {}) {
    const evalDate = options.evaluationDate !== undefined ? options.evaluationDate : DEFAULT_EVAL_DATE;
    const now = options.now instanceof Date ? options.now : new Date();
    return engine.evaluate(rawInput, { evaluationDate: evalDate, now });
  }

  function computeCoordinatedSalary(annualGross, bvgPlan = 'obligatorium') {
    const grossNum = Number(annualGross);
    if (!Number.isFinite(grossNum) || grossNum < 0) return 0;
    const res = evaluateStrict(toEngineInput(normalizeConfig({
      annualGross: grossNum,
      bvgPlan
    })));
    if (!res.actionsAllowed) return 0;
    return minorToChf(res.snapshot.outputs.coordinatedSalaryChf);
  }

  function calculatePayroll(rawConfig = {}, options = {}) {
    const config = normalizeConfig(rawConfig);
    const evalDate = options.evaluationDate !== undefined ? options.evaluationDate : DEFAULT_EVAL_DATE;
    const now = options.now instanceof Date ? options.now : new Date();
    const res = engine.evaluate(toEngineInput(config), { evaluationDate: evalDate, now });
    if (!res || !res.actionsAllowed) {
      throw new Error(`ch-lohn-netto engine evaluation failed: ${res?.reason || 'invalid'}`);
    }
    const o = res.snapshot.outputs;
    const gross = minorToChf(o.annualGrossChf);
    const months = Number(o.months);
    const ahv = minorToChf(o.ahvIvEoChf);
    const alv = minorToChf(o.alvChf);
    const alvBase = minorToChf(o.alvBaseChf);
    const nbu = minorToChf(o.nbuChf);
    const nbuBase = minorToChf(o.nbuBaseChf);
    const ktg = minorToChf(o.ktgChf);
    const bvg = minorToChf(o.bvgChf);
    const coordinatedSalary = minorToChf(o.coordinatedSalaryChf);
    const totalDeductions = minorToChf(o.totalDeductionsChf);
    const annualNet = minorToChf(o.annualNetChf);
    const bvgTotalRate = Number(o.bvgTotalBps) / 10000;
    const bvgEmployeeRate = Number(o.bvgEmployeeBps) / 10000;

    return {
      config,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate,
      reviewNotice: res.snapshot.reviewNotice,
      months,
      annualGross: gross,
      monthlyGross: gross / months,
      monthlyGrossRounded: minorToChf(o.monthlyGrossChf),
      annualNet,
      monthlyNet: annualNet / months,
      monthlyNetRounded: minorToChf(o.monthlyNetChf),
      totalDeductions,
      monthlyDeductions: totalDeductions / months,
      monthlyDeductionsRounded: minorToChf(o.monthlyDeductionsChf),
      monthlySocialDeductionsRounded: minorToChf(o.monthlySocialDeductionsChf),
      deductionRatio: gross > 0 ? totalDeductions / gross : 0,
      deductionRatioBps: Number(o.deductionRatioBps),
      netRatio: gross > 0 ? annualNet / gross : 1,
      netRatioBps: Number(o.netRatioBps),
      combinedRateBps: Number(o.combinedRateBps),
      ahv,
      alv,
      alvBase,
      nbu,
      nbuBase,
      ktg,
      bvg,
      coordinatedSalary,
      bvgTotalRate,
      bvgEmployeeRate,
      belowBvgThreshold: Boolean(o.belowBvgThreshold)
    };
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULT_EVAL_DATE,
    AHV_IV_EO_RATE,
    ALV_RATE,
    ALV_CAP,
    UVG_CAP,
    BVG_ENTRY_THRESHOLD,
    BVG_COORD_DEDUCTION,
    BVG_UPPER_LIMIT,
    BVG_MIN_COORD,
    BVG_MAX_COORD,
    BVG_AGE_BANDS,
    DEFAULT_CONFIG,
    normalizeConfig,
    isValidStateV2,
    evaluateStrict,
    computeCoordinatedSalary,
    calculatePayroll
  });
});
