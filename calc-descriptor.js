'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "ch-lohn-netto",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "CH",
    "jurisdiction": "CH-Federal",
    "taxYear": "2026",
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "BSV / Informationsstelle AHV/IV / Fedlex (AHVG, IVG, EOG, AVIG, BVG)",
    "officialUrl": "https://www.bsv.admin.ch/bsv/de/home/sozialversicherungen/ueberblick/beitraege.html",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Zurich",
    "sources": [
      "BSV Beitragssätze der Sozialversicherungen 2026: AHV/IV/EO 5.30% AN (uncapped), ALV 1.10% AN up to CHF 148,200 (ALV2 abolished 2023-01-01)",
      "Informationsstelle AHV/IV Merkblatt 2.01 & Synoptische Tabelle 2026-01-01",
      "Art. 2 Abs. 1 & Art. 8 Abs. 2 BVG (Fedlex): 2026 entry threshold strictly > CHF 22,680; coordination deduction CHF 26,460; upper limit CHF 90,720; min coordinated CHF 3,780",
      "Art. 16 & Art. 66 BVG: age-band retirement credits 7%/10%/15%/18%, employer pays at least 50%"
    ],
    "exclusions": [
      "Excludes cantonal/municipal income taxes and Quellensteuer (withholding tax)",
      "Excludes pension-fund risk/administration fees or higher voluntary employer splits beyond statutory 50/50 savings credits"
    ],
    "assumptions": [
      "Single-employer full-year Swiss employment salary in CHF rounded HALF_UP to 0.01 CHF (rappen)"
    ]
  },
  "ruleSets": [
    {
      "id": "ch-payroll-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "ch2026"
    }
  ],
  "format": {
    "currency": "CHF",
    "moneyDigits": 2,
    "decimal": ".",
    "group": "'",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "annualGross",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "96000.00",
      "allowGrouping": true,
      "allowSpaceGrouping": true,
      "privacy": "private",
      "required": true
    },
    {
      "id": "basis",
      "type": "enum",
      "options": [
        "annual",
        "monthly12",
        "monthly13"
      ],
      "default": "annual",
      "privacy": "public",
      "required": true
    },
    {
      "id": "ageBand",
      "type": "enum",
      "options": [
        "25-34",
        "35-44",
        "45-54",
        "55-65"
      ],
      "default": "35-44",
      "privacy": "public",
      "required": true
    },
    {
      "id": "bvgPlan",
      "type": "enum",
      "options": [
        "obligatorium",
        "ueberobligatorium",
        "under25"
      ],
      "default": "obligatorium",
      "privacy": "public",
      "required": true
    },
    {
      "id": "nbuEnabled",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "nbuRate",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "500",
      "default": "0.80",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "ktgEnabled",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "ktgRate",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "500",
      "default": "0.50",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "default-96k-12x",
      "kind": "synthetic",
      "values": {
        "annualGross": "96000.00",
        "basis": "annual",
        "ageBand": "35-44",
        "bvgPlan": "obligatorium",
        "nbuEnabled": true,
        "nbuRate": "0.80",
        "ktgEnabled": true,
        "ktgRate": "0.50"
      }
    },
    {
      "id": "bvg-entry-exact-22680",
      "kind": "synthetic",
      "values": {
        "annualGross": "22680.00",
        "basis": "annual",
        "ageBand": "35-44",
        "bvgPlan": "obligatorium",
        "nbuEnabled": true,
        "nbuRate": "0.80",
        "ktgEnabled": true,
        "ktgRate": "0.50"
      }
    },
    {
      "id": "high-200k-55-65",
      "kind": "synthetic",
      "values": {
        "annualGross": "200000.00",
        "basis": "annual",
        "ageBand": "55-65",
        "bvgPlan": "obligatorium",
        "nbuEnabled": true,
        "nbuRate": "1.00",
        "ktgEnabled": true,
        "ktgRate": "0.50"
      }
    }
  ],
  "params": {
    "ch2026": {
      "maxAnnualGross": "100000000",
      "ahvIvEoBps": "530",
      "alvBps": "110",
      "alvCap": "14820000",
      "uvgCap": "14820000",
      "bvgEntryThreshold": "2268000",
      "bvgCoordDeduction": "2646000",
      "bvgUpperLimit": "9072000",
      "bvgMinCoord": "378000",
      "bvgMaxCoord": "6426000",
      "bvgAgeBandTable": {
        "25-34": {
          "totalBps": "700",
          "eeBps": "350"
        },
        "35-44": {
          "totalBps": "1000",
          "eeBps": "500"
        },
        "45-54": {
          "totalBps": "1500",
          "eeBps": "750"
        },
        "55-65": {
          "totalBps": "1800",
          "eeBps": "900"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedGross",
      "op": "round.clamp",
      "args": [
        "$in.annualGross"
      ],
      "hardMin": {
        "minor": "0"
      },
      "hardMax": "$p.maxAnnualGross",
      "errorField": "annualGross"
    },
    {
      "id": "ahvIvEoChf",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedGross",
        "$p.ahvIvEoBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "alvBaseChf",
      "op": "math.min",
      "args": [
        "$n.checkedGross",
        "$p.alvCap"
      ]
    },
    {
      "id": "alvChf",
      "op": "math.mulDivRound",
      "args": [
        "$n.alvBaseChf",
        "$p.alvBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalFirstPillarAndAlvChf",
      "op": "math.add",
      "args": [
        "$n.ahvIvEoChf",
        "$n.alvChf"
      ]
    },
    {
      "id": "uvgCappedGross",
      "op": "math.min",
      "args": [
        "$n.checkedGross",
        "$p.uvgCap"
      ]
    },
    {
      "id": "nbuBaseChf",
      "op": "logic.if",
      "args": [
        "$in.nbuEnabled",
        "$n.uvgCappedGross",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "nbuChf",
      "op": "math.mulDivRound",
      "args": [
        "$n.nbuBaseChf",
        "$in.nbuRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP",
      "errorField": "nbuRate"
    },
    {
      "id": "ktgBaseChf",
      "op": "logic.if",
      "args": [
        "$in.ktgEnabled",
        "$n.checkedGross",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "ktgChf",
      "op": "math.mulDivRound",
      "args": [
        "$n.ktgBaseChf",
        "$in.ktgRate",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP",
      "errorField": "ktgRate"
    },
    {
      "id": "isUnder25",
      "op": "logic.eq",
      "args": [
        "$in.bvgPlan",
        {
          "literal": "under25"
        }
      ]
    },
    {
      "id": "isNotUnder25",
      "op": "logic.not",
      "args": [
        "$n.isUnder25"
      ]
    },
    {
      "id": "isUber",
      "op": "logic.eq",
      "args": [
        "$in.bvgPlan",
        {
          "literal": "ueberobligatorium"
        }
      ]
    },
    {
      "id": "aboveBvgThreshold",
      "op": "logic.gt",
      "args": [
        "$n.checkedGross",
        "$p.bvgEntryThreshold"
      ]
    },
    {
      "id": "belowOrEqualBvgThreshold",
      "op": "logic.not",
      "args": [
        "$n.aboveBvgThreshold"
      ]
    },
    {
      "id": "bvgApplicable",
      "op": "logic.and",
      "args": [
        "$n.aboveBvgThreshold",
        "$n.isNotUnder25"
      ]
    },
    {
      "id": "rawUberCoord",
      "op": "math.sub",
      "args": [
        "$n.checkedGross",
        "$p.bvgCoordDeduction"
      ]
    },
    {
      "id": "uberCoord",
      "op": "math.max",
      "args": [
        "$p.bvgMinCoord",
        "$n.rawUberCoord"
      ]
    },
    {
      "id": "obligCappedGross",
      "op": "math.min",
      "args": [
        "$n.checkedGross",
        "$p.bvgUpperLimit"
      ]
    },
    {
      "id": "rawObligCoord",
      "op": "math.sub",
      "args": [
        "$n.obligCappedGross",
        "$p.bvgCoordDeduction"
      ]
    },
    {
      "id": "obligCoordFloor",
      "op": "math.max",
      "args": [
        "$p.bvgMinCoord",
        "$n.rawObligCoord"
      ]
    },
    {
      "id": "obligCoord",
      "op": "math.min",
      "args": [
        "$p.bvgMaxCoord",
        "$n.obligCoordFloor"
      ]
    },
    {
      "id": "planCoord",
      "op": "logic.if",
      "args": [
        "$n.isUber",
        "$n.uberCoord",
        "$n.obligCoord"
      ]
    },
    {
      "id": "coordinatedSalaryChf",
      "op": "logic.if",
      "args": [
        "$n.bvgApplicable",
        "$n.planCoord",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "ageBandTotalBps",
      "op": "lookup.exact",
      "args": [
        "$p.bvgAgeBandTable",
        "$in.ageBand"
      ],
      "field": "totalBps"
    },
    {
      "id": "ageBandEeBps",
      "op": "lookup.exact",
      "args": [
        "$p.bvgAgeBandTable",
        "$in.ageBand"
      ],
      "field": "eeBps"
    },
    {
      "id": "bvgTotalBps",
      "op": "logic.if",
      "args": [
        "$n.isUnder25",
        {
          "int": "0"
        },
        "$n.ageBandTotalBps"
      ]
    },
    {
      "id": "bvgEmployeeBps",
      "op": "logic.if",
      "args": [
        "$n.isUnder25",
        {
          "int": "0"
        },
        "$n.ageBandEeBps"
      ]
    },
    {
      "id": "bvgChf",
      "op": "math.mulDivRound",
      "args": [
        "$n.coordinatedSalaryChf",
        "$n.bvgEmployeeBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "dedSub1",
      "op": "math.add",
      "args": [
        "$n.totalFirstPillarAndAlvChf",
        "$n.nbuChf"
      ]
    },
    {
      "id": "dedSub2",
      "op": "math.add",
      "args": [
        "$n.dedSub1",
        "$n.ktgChf"
      ]
    },
    {
      "id": "totalDeductionsChf",
      "op": "math.add",
      "args": [
        "$n.dedSub2",
        "$n.bvgChf"
      ]
    },
    {
      "id": "rawAnnualNet",
      "op": "math.sub",
      "args": [
        "$n.checkedGross",
        "$n.totalDeductionsChf"
      ]
    },
    {
      "id": "annualNetChf",
      "op": "math.max",
      "args": [
        {
          "minor": "0"
        },
        "$n.rawAnnualNet"
      ]
    },
    {
      "id": "isMonthly13",
      "op": "logic.eq",
      "args": [
        "$in.basis",
        {
          "literal": "monthly13"
        }
      ]
    },
    {
      "id": "months",
      "op": "logic.if",
      "args": [
        "$n.isMonthly13",
        {
          "int": "13"
        },
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "monthlyGrossChf",
      "op": "math.divRound",
      "args": [
        "$n.checkedGross",
        "$n.months"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlySocialDeductionsChf",
      "op": "math.divRound",
      "args": [
        "$n.totalFirstPillarAndAlvChf",
        "$n.months"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyDeductionsChf",
      "op": "math.divRound",
      "args": [
        "$n.totalDeductionsChf",
        "$n.months"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyNetChf",
      "op": "math.divRound",
      "args": [
        "$n.annualNetChf",
        "$n.months"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "hasPositiveGross",
      "op": "logic.gt",
      "args": [
        "$n.checkedGross",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "safeGrossDenom",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveGross",
        "$n.checkedGross",
        {
          "minor": "1"
        }
      ]
    },
    {
      "id": "rawDeductionRatioBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalDeductionsChf",
        {
          "int": "10000"
        },
        "$n.safeGrossDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "deductionRatioBps",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveGross",
        "$n.rawDeductionRatioBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rawNetRatioBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualNetChf",
        {
          "int": "10000"
        },
        "$n.safeGrossDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "netRatioBps",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveGross",
        "$n.rawNetRatioBps",
        {
          "int": "10000"
        }
      ]
    },
    {
      "id": "rawCombinedRateBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalFirstPillarAndAlvChf",
        {
          "int": "10000"
        },
        "$n.safeGrossDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "combinedRateBps",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveGross",
        "$n.rawCombinedRateBps",
        {
          "int": "0"
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "annualGrossChf",
      "ref": "$n.checkedGross",
      "type": "money"
    },
    {
      "id": "months",
      "ref": "$n.months",
      "type": "integer"
    },
    {
      "id": "monthlyGrossChf",
      "ref": "$n.monthlyGrossChf",
      "type": "money"
    },
    {
      "id": "ahvIvEoChf",
      "ref": "$n.ahvIvEoChf",
      "type": "money"
    },
    {
      "id": "alvBaseChf",
      "ref": "$n.alvBaseChf",
      "type": "money"
    },
    {
      "id": "alvChf",
      "ref": "$n.alvChf",
      "type": "money"
    },
    {
      "id": "totalFirstPillarAndAlvChf",
      "ref": "$n.totalFirstPillarAndAlvChf",
      "type": "money"
    },
    {
      "id": "monthlySocialDeductionsChf",
      "ref": "$n.monthlySocialDeductionsChf",
      "type": "money"
    },
    {
      "id": "combinedRateBps",
      "ref": "$n.combinedRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "nbuBaseChf",
      "ref": "$n.nbuBaseChf",
      "type": "money"
    },
    {
      "id": "nbuChf",
      "ref": "$n.nbuChf",
      "type": "money"
    },
    {
      "id": "ktgChf",
      "ref": "$n.ktgChf",
      "type": "money"
    },
    {
      "id": "coordinatedSalaryChf",
      "ref": "$n.coordinatedSalaryChf",
      "type": "money"
    },
    {
      "id": "bvgTotalBps",
      "ref": "$n.bvgTotalBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "bvgEmployeeBps",
      "ref": "$n.bvgEmployeeBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "bvgChf",
      "ref": "$n.bvgChf",
      "type": "money"
    },
    {
      "id": "belowBvgThreshold",
      "ref": "$n.belowOrEqualBvgThreshold",
      "type": "boolean"
    },
    {
      "id": "totalDeductionsChf",
      "ref": "$n.totalDeductionsChf",
      "type": "money"
    },
    {
      "id": "monthlyDeductionsChf",
      "ref": "$n.monthlyDeductionsChf",
      "type": "money"
    },
    {
      "id": "annualNetChf",
      "ref": "$n.annualNetChf",
      "type": "money"
    },
    {
      "id": "monthlyNetChf",
      "ref": "$n.monthlyNetChf",
      "type": "money"
    },
    {
      "id": "deductionRatioBps",
      "ref": "$n.deductionRatioBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "netRatioBps",
      "ref": "$n.netRatioBps",
      "type": "integer",
      "unit": "bps"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "monthlyNetChf",
          "annualNetChf",
          "annualGrossChf",
          "deductionRatioBps"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "main"
    ]
  },
  "privacy": {
    "storage": "local",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "CH-LOHN-LAW-SPEC-100K",
      "CH-LOHN-ALV-EXACT-CAP-148200",
      "CH-LOHN-HIGH-200K-55-65",
      "CH-LOHN-MONTHLY-96K-12X",
      "CH-LOHN-BVG-ENTRY-22679",
      "CH-LOHN-BVG-ENTRY-EXACT-22680-BUGFIX",
      "CH-LOHN-BVG-ENTRY-22681",
      "CH-LOHN-BVG-MIN-COORD-25K-25-34",
      "CH-LOHN-MID-80K-NO-NBU-KTG",
      "CH-LOHN-UBER-130K-13X-45-54",
      "CH-LOHN-UNDER25-60K",
      "CH-LOHN-ZERO-SALARY"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
