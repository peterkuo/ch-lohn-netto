# CH Brutto-Netto Salary (`ch-lohn-netto`)

**Live App**: https://peterkuo.github.io/ch-lohn-netto/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable Swiss payroll deduction calculator (`CH` region only). Breaks down gross salary (`Bruttolohn`) to net pay (`Nettolohn`) using official 2025–2026 statutory Swiss rates.

> **Disclaimer**: For local estimation reference only — not official legal, tax, or financial advice. Covers statutory social insurance & BVG pension deductions (excl. cantonal income tax / Quellensteuer).

## Statutory Constants Modeled (2025–2026)

- **AHV / IV / EO**: `5.30%` employee share (uncapped on active employment gross).
- **ALV (Unemployment Insurance)**: `1.10%` up to `CHF 148,200` / year (solidarity surcharge ALV2 abolished Jan 1, 2023).
- **NBU (Non-Occupational Accident)**: Compulsory when working `≥ 8h/week`, capped at `CHF 148,200` / year (toggleable + adjustable rate, default `0.8%`).
- **KTG (Daily Sickness Allowance)**: Policy-dependent employee share (toggleable + adjustable rate, default `0.5%`).
- **BVG / LPP (2nd Pillar, BSV 2025–2026)**:
  - Entry threshold: `CHF 22,680`
  - Coordination deduction: `CHF 26,460`
  - Statutory upper limit: `CHF 90,720` (max coordinated salary `CHF 64,260`, min `CHF 3,780`)
  - Age-band retirement credits: `25–34: 7%` (`3.5%` EE), `35–44: 10%` (`5.0%` EE), `45–54: 15%` (`7.5%` EE), `55–65: 18%` (`9.0%` EE) under statutory 50/50 minimum split, plus optional extended plan (`Überobligatorium`) and under-25 mode in Help (`?`).

## Features & Privacy

- **Annual / 12× / 13× Payout Basis**: Switch smoothly between annual gross and 12- or 13-month Swiss salary schedules.
- **Visual Proportional Bar & Payslip Table**: Instant tabular-nums breakdown with one-click copy summary and Undo-enabled Reset.
- **100% Local & Offline**: Preferences and salary inputs stay in browser `localStorage` only. Zero runtime CDN dependencies.
- **Languages**: Supports German (`de`) and English (`en`) UI per `(A)`-class `CH` region rules.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/ch-lohn-netto/`. The request uses a fixed title and a random cache buster, excluding URL parameters, fragments, and user input. Local previews, offline launches, and downloaded files skip counting.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
