# LAW-SPEC: Switzerland 2026 Employee Social Security (AHV/IV/EO 5.30% & ALV 1.10%) (`ch-lohn-netto`)

## 1. Metadata & Effective Window
- **App Slug**: `ch-lohn-netto`
- **Jurisdiction**: Switzerland (CH — Bundesamt für Sozialversicherungen / BSV & AHV/IV)
- **Statute / Scheme**: AHVG / IVG / EOG (2026 Employee 5.30% Uncapped = 4.35% AHV + 0.70% IV + 0.25% EO), AVIG (2026 Employee ALV 1.10% up to CHF 148,200/yr Cap, No Solidarity Surcharge), UVG/NBU (capped at CHF 148,200), KTG, and BVG (Art. 2 Abs. 1 strictly > CHF 22,680 entry threshold, coordination deduction CHF 26,460, upper limit CHF 90,720, min coordinated CHF 3,780, age bands 7%/10%/15%/18% 50/50 split)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: CHF; rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Bundesamt für Sozialversicherungen (BSV / Admin.ch) | Beitragssätze der Sozialversicherungen 2026 (AHV/IV/EO 5,30 % AN + ALV 1,10 % bis CHF 148'200) | https://www.bsv.admin.ch/bsv/de/home/sozialversicherungen/ueberblick/beitraege.html |
| S2 | Informationsstelle AHV/IV | Merkblatt 2.01 — Lohnbeiträge an die AHV, die IV und die EO (10,6 % paritätisch = 5,3 % AN) | https://www.ahv-iv.ch/de/Merkbl%C3%A4tter-Formulare/Merkbl%C3%A4tter/Beitr%C3%A4ge-AHV-IV-EO-ALV |
| S3 | Fedlex / Swiss Confederation | Art. 2 Abs. 1 BVG (SR 831.40) — Mandatory entry threshold strictly more than CHF 22,680 (2026; note 2027 statutory update to CHF 23,040 tracked separately) | https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de#art_2 |
| S4 | BSV | Die Altersvorsorge in der beruflichen Vorsorge (2026 Grenzbeträge: Eintritt CHF 22'680, Koordinationsabzug CHF 26'460, Obergrenze CHF 90'720, min. CHF 3'780) | https://www.bsv.admin.ch/de/altersvorsorge-beruflichen-vorsorge |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossAnnualSalaryChf` | number | `>= 0` | `100000` | Gross annual Swiss employment salary in CHF. |

### 3.2 Core Statutory Constants (2026 BSV, S1, S2)
1. **Employee AHV / IV / EO**: **`5.30%`** uncapped (`4.35%` AHV + `0.70%` IV + `0.25%` EO; matched `5.30%` by employer).
2. **Employee ALV**: **`1.10%`** on salary up to **`CHF 148,200/year`** (`max CHF 1,630.20/yr`; `0%` above `CHF 148,200` — solidarity surcharge abolished).

3. **BVG / LPP 2026 Mandatory Thresholds (S3, S4)**:
   - Entry threshold (**strictly greater than** per Art. 2 Abs. 1 BVG): `grossAnnualSalaryChf > CHF 22,680.00` (exact `22,680.00` is NOT subject to mandatory BVG).
   - Coordination deduction: `CHF 26,460.00`; Upper limit (Obligatorium): `CHF 90,720.00`; Min coordinated: `CHF 3,780.00`; Max coordinated: `CHF 64,260.00`.
   - Age-band retirement credits (Art. 16 & Art. 66 BVG, 50/50 minimum split): `25–34: 7% (3.5% EE)`, `35–44: 10% (5.0% EE)`, `45–54: 15% (7.5% EE)`, `55–65: 18% (9.0% EE)`.

### 3.3 Exact Calculation Algorithm
```text
ahvIvEoChf = round2(grossAnnualSalaryChf * 0.053)
alvChf = round2(min(grossAnnualSalaryChf, 148200) * 0.011)
totalFirstPillarAndAlvChf = round2(ahvIvEoChf + alvChf)
bvgApplicable = (bvgPlan != 'under25') && (grossAnnualSalaryChf > 22680)
coordinatedSalaryChf = bvgApplicable
  ? (bvgPlan == 'ueberobligatorium'
      ? max(3780, grossAnnualSalaryChf - 26460)
      : clamp(min(grossAnnualSalaryChf, 90720) - 26460, 3780, 64260))
  : 0
bvgChf = round2(coordinatedSalaryChf * bvgEmployeeRate)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Annual CHF 100,000 -> AHV/IV/EO CHF 5,300.00 + ALV CHF 1,100.00 = CHF 6,400.00)**: `grossAnnualSalaryChf=100000, ahvIvEoChf=5300, alvChf=1100, totalFirstPillarAndAlvChf=6400` (S1).
2. **Case 2 (Annual CHF 148,200 exact ALV cap -> AHV/IV/EO CHF 7,854.60 + ALV CHF 1,630.20 = CHF 9,484.80)**: `grossAnnualSalaryChf=148200, ahvIvEoChf=7854.6, alvChf=1630.2, totalFirstPillarAndAlvChf=9484.8` (S1).
3. **Case 3 (Annual CHF 200,000 -> AHV/IV/EO CHF 10,600.00 + ALV capped CHF 1,630.20 = CHF 12,230.20)**: `grossAnnualSalaryChf=200000, ahvIvEoChf=10600, alvChf=1630.2, totalFirstPillarAndAlvChf=12230.2` (S1).
4. **Case 4 (Annual CHF 96,000 = CHF 8,000/mo -> Monthly AHV/IV/EO CHF 424.00 + ALV CHF 88.00 = CHF 512.00/mo)**: `monthlyGrossChf=8000, monthlySocialDeductionsChf=512` (S1).
5. **Case 5 (Combined employee AHV/IV/EO + ALV rate up to CHF 148,200 = 6.40%)**: `combinedRatePct=6.4` (S1, S2).
6. **Case 6 (BVG exact entry threshold CHF 22,680 vs CHF 22,681, age 35–44, Obligatorium)**: `gross=22680 -> coordinatedSalaryChf=0, bvgChf=0, annualNetChf=20933.64`; `gross=22681 -> coordinatedSalaryChf=3780, bvgChf=189.00` (S3, S4; fixes legacy `< 22680` implementation bug).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Switzerland 2026 employee social security rates (5.30% AHV/IV/EO uncapped, 1.10% ALV capped at CHF 148,200) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | R0 read-only runtime audit confirmed MATCH across all 5 spot checks (calc.js 2026 5.30% AHV/IV/EO and 1.10% ALV up to CHF 148,200); upgraded to R0-VERIFIED. | S1, S2 |
| 2027-01-01 | batch-5-ch-lohn-netto | `implementation-bug` | Migrating to calculator-kit caught legacy BVG entry boundary defect (`< 22680` instead of statutory `<= 22680` / strictly `> 22680` per Art. 2 Abs. 1 BVG & tax-CH-law evidence). Fixed in descriptor.json (`gt 2268000`) and added Oracle Case 6; 2027 BVG threshold update (CHF 23,040) tracked for separate law-year rollover. | S3, S4 |
