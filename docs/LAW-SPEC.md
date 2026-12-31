# LAW-SPEC: Switzerland 2026 Employee Social Security (AHV/IV/EO 5.30% & ALV 1.10%) (`ch-lohn-netto`)

## 1. Metadata & Effective Window
- **App Slug**: `ch-lohn-netto`
- **Jurisdiction**: Switzerland (CH — Bundesamt für Sozialversicherungen / BSV & AHV/IV)
- **Statute / Scheme**: AHVG / IVG / EOG (2026 Employee 5.30% Uncapped = 4.35% AHV + 0.70% IV + 0.25% EO) & AVIG (2026 Employee ALV 1.10% up to CHF 148,200/yr Cap, No Solidarity Surcharge)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: CHF; rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Bundesamt für Sozialversicherungen (BSV / Admin.ch) | Beitragssätze der Sozialversicherungen 2026 (AHV/IV/EO 5,30 % AN + ALV 1,10 % bis CHF 148'200) | https://www.bsv.admin.ch/bsv/de/home/sozialversicherungen/ueberblick/beitraege.html |
| S2 | Informationsstelle AHV/IV | Merkblatt 2.01 — Lohnbeiträge an die AHV, die IV und die EO (10,6 % paritätisch = 5,3 % AN) | https://www.ahv-iv.ch/de/Merkbl%C3%A4tter-Formulare/Merkbl%C3%A4tter/Beitr%C3%A4ge-AHV-IV-EO-ALV |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossAnnualSalaryChf` | number | `>= 0` | `100000` | Gross annual Swiss employment salary in CHF. |

### 3.2 Core Statutory Constants (2026 BSV, S1, S2)
1. **Employee AHV / IV / EO**: **`5.30%`** uncapped (`4.35%` AHV + `0.70%` IV + `0.25%` EO; matched `5.30%` by employer).
2. **Employee ALV**: **`1.10%`** on salary up to **`CHF 148,200/year`** (`max CHF 1,630.20/yr`; `0%` above `CHF 148,200` — solidarity surcharge abolished).

### 3.3 Exact Calculation Algorithm
```text
ahvIvEoChf = round2(grossAnnualSalaryChf * 0.053)
alvChf = round2(min(grossAnnualSalaryChf, 148200) * 0.011)
totalFirstPillarAndAlvChf = round2(ahvIvEoChf + alvChf)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Annual CHF 100,000 -> AHV/IV/EO CHF 5,300.00 + ALV CHF 1,100.00 = CHF 6,400.00)**: `grossAnnualSalaryChf=100000, ahvIvEoChf=5300, alvChf=1100, totalFirstPillarAndAlvChf=6400` (S1).
2. **Case 2 (Annual CHF 148,200 exact ALV cap -> AHV/IV/EO CHF 7,854.60 + ALV CHF 1,630.20 = CHF 9,484.80)**: `grossAnnualSalaryChf=148200, ahvIvEoChf=7854.6, alvChf=1630.2, totalFirstPillarAndAlvChf=9484.8` (S1).
3. **Case 3 (Annual CHF 200,000 -> AHV/IV/EO CHF 10,600.00 + ALV capped CHF 1,630.20 = CHF 12,230.20)**: `grossAnnualSalaryChf=200000, ahvIvEoChf=10600, alvChf=1630.2, totalFirstPillarAndAlvChf=12230.2` (S1).
4. **Case 4 (Annual CHF 96,000 = CHF 8,000/mo -> Monthly AHV/IV/EO CHF 424.00 + ALV CHF 88.00 = CHF 512.00/mo)**: `monthlyGrossChf=8000, monthlySocialDeductionsChf=512` (S1).
5. **Case 5 (Combined employee AHV/IV/EO + ALV rate up to CHF 148,200 = 6.40%)**: `combinedRatePct=6.4` (S1, S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Switzerland 2026 employee social security rates (5.30% AHV/IV/EO uncapped, 1.10% ALV capped at CHF 148,200) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | R0 read-only runtime audit confirmed MATCH across all 5 spot checks (calc.js 2026 5.30% AHV/IV/EO and 1.10% ALV up to CHF 148,200); upgraded to R0-VERIFIED. | S1, S2 |
