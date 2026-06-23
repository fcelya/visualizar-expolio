import { SOURCES } from '../sources';
import { bracket, type TaxBracket, type TaxParams } from '../types';

const stateScale: TaxBracket[] = [
  bracket(12450, 9.5),
  bracket(20200, 12),
  bracket(35200, 15),
  bracket(60000, 18.5),
  bracket(300000, 22.5),
  bracket(null, 24.5),
];

function duplicateScale(scale: TaxBracket[]): TaxBracket[] {
  return scale.map((b) => ({ upTo: b.upTo, rate: b.rate * 2 }));
}

const regionalScales = {
  AND: [
    bracket(13000, 9.5),
    bracket(21100, 12),
    bracket(35200, 15),
    bracket(60000, 18.5),
    bracket(null, 22.5),
  ],
  ARA: [
    bracket(13972.5, 9.5),
    bracket(21210, 12),
    bracket(36960, 15),
    bracket(52500, 18.5),
    bracket(60000, 20.5),
    bracket(80000, 23),
    bracket(90000, 24),
    bracket(130000, 25),
    bracket(null, 25.5),
  ],
  AST: [
    bracket(12450, 9),
    bracket(17707, 12),
    bracket(33007, 14),
    bracket(53407, 19.2),
    bracket(70000, 21.5),
    bracket(90000, 22.5),
    bracket(175000, 25),
    bracket(null, 26),
  ],
  BAL: [
    bracket(10000, 9),
    bracket(18000, 11.25),
    bracket(30000, 14.25),
    bracket(48000, 17.5),
    bracket(70000, 19),
    bracket(90000, 21.75),
    bracket(120000, 22.75),
    bracket(175000, 23.75),
    bracket(null, 24.75),
  ],
  CAN: [
    bracket(12450, 9),
    bracket(17707, 11.5),
    bracket(33007, 14),
    bracket(53407, 18.5),
    bracket(90000, 23.5),
    bracket(120000, 25),
    bracket(null, 26),
  ],
  CANT: [
    bracket(13000, 8.5),
    bracket(21000, 11),
    bracket(35200, 14.5),
    bracket(60000, 18),
    bracket(90000, 22.5),
    bracket(null, 24.5),
  ],
  CLM: [
    bracket(12450, 9.5),
    bracket(20200, 12),
    bracket(35200, 15),
    bracket(60000, 18.5),
    bracket(null, 22.5),
  ],
  CYL: [
    bracket(12450, 9),
    bracket(20200, 12),
    bracket(35200, 14),
    bracket(53407, 18.5),
    bracket(null, 21.5),
  ],
  CAT: [
    bracket(12500, 9.5),
    bracket(22000, 12.5),
    bracket(33000, 16),
    bracket(53000, 19),
    bracket(90000, 21.5),
    bracket(120000, 23.5),
    bracket(175000, 24.5),
    bracket(null, 25.5),
  ],
  EXT: [
    bracket(12450, 8),
    bracket(20200, 10),
    bracket(24200, 16),
    bracket(35200, 17.5),
    bracket(60000, 21),
    bracket(80200, 23.5),
    bracket(99200, 24),
    bracket(120200, 24.5),
    bracket(null, 25),
  ],
  GAL: [
    bracket(12985, 9),
    bracket(21069, 11.65),
    bracket(35200, 14.9),
    bracket(60000, 18.4),
    bracket(null, 22.5),
  ],
  MAD: [
    bracket(13362, 8.5),
    bracket(19004, 10.7),
    bracket(35425, 12.8),
    bracket(57320, 17.4),
    bracket(null, 20.5),
  ],
  MUR: [
    bracket(12450, 9.5),
    bracket(20200, 11.2),
    bracket(34000, 13.3),
    bracket(60000, 17.9),
    bracket(null, 22.5),
  ],
  RIO: [
    bracket(12450, 8),
    bracket(20200, 10.6),
    bracket(35200, 13.6),
    bracket(40000, 17.8),
    bracket(50000, 18.3),
    bracket(60000, 19),
    bracket(120000, 24.5),
    bracket(null, 27),
  ],
  CVA: [
    bracket(12000, 9),
    bracket(22000, 12),
    bracket(32000, 15),
    bracket(42000, 17.5),
    bracket(52000, 20),
    bracket(62000, 22.5),
    bracket(72000, 25),
    bracket(100000, 26.5),
    bracket(150000, 27.5),
    bracket(200000, 28.5),
    bracket(null, 29.5),
  ],
  CEU: stateScale,
  MEL: stateScale,
  PV: duplicateScale(stateScale),
  NAV: duplicateScale(stateScale),
};

export const taxParams2025: TaxParams = {
  year: 2025,
  socialSecurity: {
    maxAnnualBase: 58914,
    // TODO: verificar base mínima grupo 1 en Orden PJC/178/2025
    minAnnualBase: 16576,
    employer: {
      commonContingencies: 0.236,
      unemployment: 0.055,
      fogasa: 0.002,
      vocationalTraining: 0.006,
      mei: 0.0067,
    },
    employee: {
      commonContingencies: 0.047,
      unemployment: 0.0155,
      fogasa: 0,
      vocationalTraining: 0.001,
      mei: 0.0013,
    },
    atEpDefaultRate: 0.015,
  },
  irpf: {
    stateScale,
    regionalScales,
    personalMinimum: 5550,
    childMinimums: [2400, 2700, 4000, 4500],
    childUnder3Extra: 2800,
    // Art. 20 LIRPF — Manual Práctico Renta 2025
    workIncomeReduction: {
      tier1Limit: 14047.5,
      tier1Amount: 6498,
      tier2Limit: 19747.5,
      tier2Coefficient: 1.14,
      tier3Limit: 264622.5,
      tier3Amount: 2000,
      tier4Coefficient: 0.14,
    },
    otherDeductibleExpenses: 2000,
  },
  consumption: {
    vatEffectiveRate: 0.15,
    exciseEffectiveRate: 0.03,
  },
  meta: {
    sources: SOURCES.filter((s) =>
      ['boe-cotizaciones-2025', 'aeat-irpf-2025', 'aeat-recaudacion-2024'].includes(
        s.id,
      ),
    ),
    notes:
      'Cotizaciones e IRPF 2025; tipos efectivos IVA/IIEE 2024. PV/NAV: aproximación escala estatal×2. Escalas autonómicas transcritas del Apéndice A del PRD — verificar contra AEAT antes de lanzar.',
  },
};
