'use strict';

// Official Swiss statutory payroll constants (2025-2026, BSV / AHV / UVG).
const AHV_IV_EO_RATE = 0.053; // 4.35% AHV + 0.70% IV + 0.25% EO (employee share)
const ALV_RATE = 0.011; // 1.10% up to CHF 148,200 (ALV2 abolished Jan 1, 2023)
const ALV_CAP = 148200;
const UVG_CAP = 148200;

const BVG_ENTRY_THRESHOLD = 22680;
const BVG_COORD_DEDUCTION = 26460;
const BVG_UPPER_LIMIT = 90720;
const BVG_MIN_COORD = 3780;
const BVG_MAX_COORD = BVG_UPPER_LIMIT - BVG_COORD_DEDUCTION; // 64,260

const BVG_AGE_BANDS = Object.freeze({
  '25-34': 0.07,
  '35-44': 0.10,
  '45-54': 0.15,
  '55-65': 0.18
});

const VALID_BASES = new Set(['annual', 'monthly12', 'monthly13']);
const VALID_PLANS = new Set(['obligatorium', 'ueberobligatorium', 'under25']);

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

function normalizeConfig(raw = {}) {
  const grossNum = Number(raw.annualGross);
  const nbuNum = Number(raw.nbuRate);
  const ktgNum = Number(raw.ktgRate);
  return {
    schemaVersion: 1,
    annualGross: Number.isFinite(grossNum) ? Math.round(clamp(grossNum, 0, 1000000)) : DEFAULT_CONFIG.annualGross,
    basis: VALID_BASES.has(raw.basis) ? raw.basis : DEFAULT_CONFIG.basis,
    ageBand: Object.hasOwn(BVG_AGE_BANDS, raw.ageBand) ? raw.ageBand : DEFAULT_CONFIG.ageBand,
    bvgPlan: VALID_PLANS.has(raw.bvgPlan) ? raw.bvgPlan : DEFAULT_CONFIG.bvgPlan,
    nbuEnabled: typeof raw.nbuEnabled === 'boolean' ? raw.nbuEnabled : DEFAULT_CONFIG.nbuEnabled,
    nbuRate: Number.isFinite(nbuNum) ? Math.round(clamp(nbuNum, 0, 5) * 100) / 100 : DEFAULT_CONFIG.nbuRate,
    ktgEnabled: typeof raw.ktgEnabled === 'boolean' ? raw.ktgEnabled : DEFAULT_CONFIG.ktgEnabled,
    ktgRate: Number.isFinite(ktgNum) ? Math.round(clamp(ktgNum, 0, 5) * 100) / 100 : DEFAULT_CONFIG.ktgRate
  };
}

function computeCoordinatedSalary(annualGross, bvgPlan) {
  if (bvgPlan === 'under25' || annualGross < BVG_ENTRY_THRESHOLD) return 0;
  if (bvgPlan === 'ueberobligatorium') {
    return Math.max(BVG_MIN_COORD, annualGross - BVG_COORD_DEDUCTION);
  }
  const cappedGross = Math.min(annualGross, BVG_UPPER_LIMIT);
  return clamp(cappedGross - BVG_COORD_DEDUCTION, BVG_MIN_COORD, BVG_MAX_COORD);
}

function calculatePayroll(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const gross = config.annualGross;

  const ahv = gross * AHV_IV_EO_RATE;
  const alvBase = Math.min(gross, ALV_CAP);
  const alv = alvBase * ALV_RATE;

  const nbuBase = config.nbuEnabled ? Math.min(gross, UVG_CAP) : 0;
  const nbu = nbuBase * (config.nbuRate / 100);

  const ktg = config.ktgEnabled ? gross * (config.ktgRate / 100) : 0;

  const coordinatedSalary = computeCoordinatedSalary(gross, config.bvgPlan);
  const bvgTotalRate = config.bvgPlan === 'under25' ? 0 : BVG_AGE_BANDS[config.ageBand];
  const bvgEmployeeRate = bvgTotalRate / 2; // Art. 66 BVG: employer pays at least 50%
  const bvg = coordinatedSalary * bvgEmployeeRate;

  const totalDeductions = ahv + alv + nbu + ktg + bvg;
  const annualNet = Math.max(0, gross - totalDeductions);
  const months = config.basis === 'monthly13' ? 13 : 12;

  return {
    config,
    months,
    annualGross: gross,
    monthlyGross: gross / months,
    annualNet,
    monthlyNet: annualNet / months,
    totalDeductions,
    monthlyDeductions: totalDeductions / months,
    deductionRatio: gross > 0 ? totalDeductions / gross : 0,
    netRatio: gross > 0 ? annualNet / gross : 1,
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
    belowBvgThreshold: gross < BVG_ENTRY_THRESHOLD
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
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
    computeCoordinatedSalary,
    calculatePayroll
  };
}
