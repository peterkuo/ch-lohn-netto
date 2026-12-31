'use strict';

const el = id => document.getElementById(id);
const storageKey = STORAGE_KEYS.language;
const stateStorage = CalculatorKit.createRevisionSafeStorage({
  appId: 'ch-lohn-netto',
  legacyKey: STORAGE_KEYS.legacyStateV1,
  v2Key: STORAGE_KEYS.stateV2,
  targetSchemaVersion: 2,
  defaultState: { ...DEFAULT_CONFIG, schemaVersion: 2 },
  validateV2: isValidStateV2,
  transformV1ToV2: v1 => ({ ...normalizeConfig(v1), schemaVersion: 2 }),
  projectV2ToV1: v2 => ({
    lossless: true,
    v1State: { ...normalizeConfig(v2), schemaVersion: 1 }
  })
});
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const loaded = stateStorage.load();
    return normalizeConfig(loaded?.state || DEFAULT_CONFIG);
  } catch {
    return normalizeConfig(DEFAULT_CONFIG);
  }
}

function saveState() {
  try {
    const res = stateStorage.save({ ...normalizeConfig(state), schemaVersion: 2 });
    if (res && res.conflict && res.externalState) {
      state = normalizeConfig(res.externalState);
      render();
    }
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatChfInt(amount) {
  const n = Math.round(Math.abs(amount));
  const str = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
  return (amount < 0 ? '−' : '') + 'CHF ' + str;
}

function formatChfDec(amount) {
  const abs = Math.abs(amount);
  const fixed = abs.toFixed(0);
  const str = fixed.replace(/\B(?=(\d{3})+(?!\d))/g, "'");
  return (amount < 0 ? '−' : '') + 'CHF ' + str;
}

function formatDeduction(amount) {
  return '−' + formatChfDec(Math.abs(amount));
}

function formatPlainChf(amount) {
  return String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'ch-lohn-netto', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function renderBar(res) {
  const svg = el('breakdownSvg');
  if (!svg) return;
  const W = 600;
  const H = 28;
  const gross = res.annualGross;
  if (gross <= 0) {
    svg.replaceChildren(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#ebe8dd' }));
    return;
  }
  const segments = [
    { val: res.annualNet, fill: '#2f5746' },
    { val: res.ahv + res.alv, fill: '#8b6d3f' },
    { val: res.nbu + res.ktg, fill: '#5c7585' },
    { val: res.bvg, fill: '#a63429' }
  ];
  const nodes = [];
  let x = 0;
  for (const seg of segments) {
    const w = (seg.val / gross) * W;
    if (w > 0.2) {
      nodes.push(svgEl('rect', { x: x.toFixed(2), y: 0, width: w.toFixed(2), height: H, fill: seg.fill }));
      x += w;
    }
  }
  svg.replaceChildren(...nodes);
}

function inputDivisor() {
  if (state.basis === 'monthly12') return 12;
  if (state.basis === 'monthly13') return 13;
  return 1;
}

function render() {
  const t = messages[currentLang()];
  const res = calculatePayroll(state);
  state = res.config;

  // R130 / R196: Keep calculator open while surfacing a subtle banner past LAW_META.reviewDue.
  const reviewBanner = el('lawReviewBanner');
  if (reviewBanner) {
    const dueCheck = CalculatorKit.checkLawReviewDue(LAW_META, new Date());
    if (dueCheck.due) {
      reviewBanner.textContent = t.lawReviewDueBanner.replace('{due}', LAW_META.reviewDue);
      reviewBanner.hidden = false;
    } else {
      reviewBanner.hidden = true;
    }
  }

  // Hero card
  el('monthlyNetValue').textContent = formatChfInt(res.monthlyNet);
  el('perMonthLabel').textContent = t.perMonth.replace('{m}', String(res.months));
  el('deductionRatePill').textContent = t.deductionRate.replace('{pct}', (res.deductionRatio * 100).toFixed(1));
  el('annualNetValue').textContent = formatChfInt(res.annualNet);
  el('annualGrossValue').textContent = formatChfInt(res.annualGross);

  // Basis & BVG segmented states
  for (const btn of document.querySelectorAll('[data-basis]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.basis === state.basis));
  }
  for (const btn of document.querySelectorAll('[data-age-band]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.ageBand === state.ageBand));
  }
  for (const btn of document.querySelectorAll('[data-bvg-mode]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.bvgMode === state.bvgPlan));
  }

  // Salary input & slider
  const div = inputDivisor();
  el('salaryLabel').textContent = div === 1
    ? t.salaryLabelAnnual
    : t.salaryLabelMonthly.replace('{m}', String(div));
  const salaryInput = el('salaryInput');
  if (document.activeElement !== salaryInput) {
    salaryInput.value = String(Math.round(state.annualGross / div));
  }
  syncAmountRange(el('salaryRange'), state.annualGross, 18000, 250000, 1000);
  el('salaryEquiv').textContent = t.salaryEquivAnnual
    .replace('{gross}', formatPlainChf(res.annualGross))
    .replace('{m}', String(res.months));

  // NBU & KTG controls
  const nbuBtn = el('nbuToggle');
  nbuBtn.setAttribute('aria-pressed', String(state.nbuEnabled));
  nbuBtn.textContent = state.nbuEnabled ? t.nbuOn : t.nbuOff;
  const nbuInput = el('nbuRate');
  if (document.activeElement !== nbuInput) nbuInput.value = state.nbuRate.toFixed(1);
  nbuInput.disabled = !state.nbuEnabled;

  const ktgBtn = el('ktgToggle');
  ktgBtn.setAttribute('aria-pressed', String(state.ktgEnabled));
  ktgBtn.textContent = state.ktgEnabled ? t.ktgOn : t.ktgOff;
  const ktgInput = el('ktgRate');
  if (document.activeElement !== ktgInput) ktgInput.value = state.ktgRate.toFixed(1);
  ktgInput.disabled = !state.ktgEnabled;

  // Payslip breakdown table
  el('colMonthlyHead').textContent = t.colMonthly.replace('{m}', String(res.months));
  el('psGrossYr').textContent = formatChfDec(res.annualGross);
  el('psGrossMo').textContent = formatChfDec(res.monthlyGross);

  el('psAhvYr').textContent = formatDeduction(res.ahv);
  el('psAhvMo').textContent = formatDeduction(res.ahv / res.months);

  el('psAlvLabel').textContent = res.annualGross > ALV_CAP ? t.rowAlvCapped : t.rowAlv;
  el('psAlvYr').textContent = formatDeduction(res.alv);
  el('psAlvMo').textContent = formatDeduction(res.alv / res.months);

  el('psNbuLabel').textContent = state.nbuEnabled
    ? t.rowNbu.replace('{rate}', state.nbuRate.toFixed(1))
    : t.rowNbuOff;
  el('psNbuYr').textContent = formatDeduction(res.nbu);
  el('psNbuMo').textContent = formatDeduction(res.nbu / res.months);

  el('psKtgLabel').textContent = state.ktgEnabled
    ? t.rowKtg.replace('{rate}', state.ktgRate.toFixed(1))
    : t.rowKtgOff;
  el('psKtgYr').textContent = formatDeduction(res.ktg);
  el('psKtgMo').textContent = formatDeduction(res.ktg / res.months);

  if (state.bvgPlan === 'under25') {
    el('psBvgLabel').textContent = t.rowBvgUnder25;
  } else if (res.belowBvgThreshold) {
    el('psBvgLabel').textContent = t.rowBvgBelow;
  } else {
    el('psBvgLabel').textContent = t.rowBvg
      .replace('{ee}', (res.bvgEmployeeRate * 100).toFixed(1))
      .replace('{coord}', formatPlainChf(res.coordinatedSalary));
  }
  el('psBvgYr').textContent = formatDeduction(res.bvg);
  el('psBvgMo').textContent = formatDeduction(res.bvg / res.months);

  el('psNetYr').textContent = formatChfDec(res.annualNet);
  el('psNetMo').textContent = formatChfDec(res.monthlyNet);

  el('bvgCoordNote').textContent = t.bvgPlanNote.replace('{coord}', formatPlainChf(res.coordinatedSalary));

  renderBar(res);
}

// Event bindings
for (const btn of document.querySelectorAll('[data-basis]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, basis: btn.dataset.basis });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-age-band]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, ageBand: btn.dataset.ageBand });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-bvg-mode]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, bvgPlan: btn.dataset.bvgMode });
    saveState();
    render();
  };
}

function setAnnualGross(val) {
  state = normalizeConfig({ ...state, annualGross: val });
  saveState();
  render();
}

el('salaryDown').onclick = () => {
  const step = state.basis === 'annual' ? 1000 : 100 * inputDivisor();
  setAnnualGross(state.annualGross - step);
};
el('salaryUp').onclick = () => {
  const step = state.basis === 'annual' ? 1000 : 100 * inputDivisor();
  setAnnualGross(state.annualGross + step);
};
el('salaryInput').oninput = () => {
  const v = Number(el('salaryInput').value);
  if (Number.isFinite(v) && v >= 0) setAnnualGross(v * inputDivisor());
};
el('salaryInput').onblur = () => {
  el('salaryInput').value = String(Math.round(state.annualGross / inputDivisor()));
};
el('salaryRange').oninput = () => {
  setAnnualGross(Number(el('salaryRange').value));
};

el('nbuToggle').onclick = () => {
  state = normalizeConfig({ ...state, nbuEnabled: !state.nbuEnabled });
  saveState();
  render();
};
el('nbuDown').onclick = () => {
  state = normalizeConfig({ ...state, nbuEnabled: true, nbuRate: state.nbuRate - 0.1 });
  saveState();
  render();
};
el('nbuUp').onclick = () => {
  state = normalizeConfig({ ...state, nbuEnabled: true, nbuRate: state.nbuRate + 0.1 });
  saveState();
  render();
};
el('nbuRate').oninput = () => {
  const v = Number(el('nbuRate').value);
  if (Number.isFinite(v) && v >= 0) {
    state = normalizeConfig({ ...state, nbuRate: v });
    saveState();
    render();
  }
};
el('nbuRate').onblur = () => { el('nbuRate').value = state.nbuRate.toFixed(1); };

el('ktgToggle').onclick = () => {
  state = normalizeConfig({ ...state, ktgEnabled: !state.ktgEnabled });
  saveState();
  render();
};
el('ktgDown').onclick = () => {
  state = normalizeConfig({ ...state, ktgEnabled: true, ktgRate: state.ktgRate - 0.1 });
  saveState();
  render();
};
el('ktgUp').onclick = () => {
  state = normalizeConfig({ ...state, ktgEnabled: true, ktgRate: state.ktgRate + 0.1 });
  saveState();
  render();
};
el('ktgRate').oninput = () => {
  const v = Number(el('ktgRate').value);
  if (Number.isFinite(v) && v >= 0) {
    state = normalizeConfig({ ...state, ktgRate: v });
    saveState();
    render();
  }
};
el('ktgRate').onblur = () => { el('ktgRate').value = state.ktgRate.toFixed(1); };

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = calculatePayroll(state);
  const text = t.summaryTemplate
    .replace('{gross}', formatPlainChf(res.annualGross))
    .replace('{m}', String(res.months))
    .replace('{mGross}', formatPlainChf(res.monthlyGross))
    .replace('{ahv}', formatPlainChf(res.ahv))
    .replace('{alv}', formatPlainChf(res.alv))
    .replace('{nbu}', formatPlainChf(res.nbu))
    .replace('{ktg}', formatPlainChf(res.ktg))
    .replace('{bvg}', formatPlainChf(res.bvg))
    .replace('{net}', formatPlainChf(res.annualNet))
    .replace('{mNet}', formatPlainChf(res.monthlyNet));
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFailed);
  } catch {
    showToast(t.copyFailed);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_CONFIG);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

// Anchor the original step at the accepted amount. Keep the window while
// dragging so the opposite arrow can return to the starting amount.
function syncAmountRange(range, value, low, high, step) {
  const ticks = n => Math.floor(n / step + 1e-8);
  const offset = (value - Number(range.min)) / step;
  if (Number(range.step) !== step || value < Number(range.min) ||
      value > Number(range.max) || Math.abs(offset - Math.round(offset)) > 1e-8) {
    range.step = String(step);
    range.min = String(+(value - Math.max(0, ticks(value - low)) * step).toFixed(8));
    range.max = String(+(value + Math.max(0, ticks(high - value)) * step).toFixed(8));
  }
  range.value = String(value);
}
