import { z } from 'zod';

export const regionCodeSchema = z.enum([
  'AND',
  'ARA',
  'AST',
  'BAL',
  'CAN',
  'CANT',
  'CYL',
  'CLM',
  'CAT',
  'EXT',
  'GAL',
  'MAD',
  'MUR',
  'RIO',
  'CVA',
  'CEU',
  'MEL',
  'PV',
  'NAV',
]);

export type RegionCode = z.infer<typeof regionCodeSchema>;

export const REGION_CODES = regionCodeSchema.options;

export const taxBracketSchema = z.object({
  upTo: z.number().nullable(),
  rate: z.number().min(0).max(1),
});

export type TaxBracket = z.infer<typeof taxBracketSchema>;

export const ssRatesSchema = z.object({
  commonContingencies: z.number(),
  unemployment: z.number(),
  fogasa: z.number(),
  vocationalTraining: z.number(),
  mei: z.number(),
});

export type SSRates = z.infer<typeof ssRatesSchema>;

export const workIncomeReductionSchema = z.object({
  tier1Limit: z.number(),
  tier1Amount: z.number(),
  tier2Limit: z.number(),
  tier2Coefficient: z.number(),
  tier3Limit: z.number(),
  tier3Amount: z.number(),
  tier4Coefficient: z.number(),
});

export type WorkIncomeReductionParams = z.infer<
  typeof workIncomeReductionSchema
>;

export const sourceRefSchema = z.object({
  id: z.string(),
  publisher: z.string(),
  title: z.string(),
  url: z.string().url(),
  referenceYear: z.number(),
  covers: z.array(z.string()).min(1),
});

export type SourceRef = z.infer<typeof sourceRefSchema>;

export const taxParamsSchema = z.object({
  year: z.number(),
  socialSecurity: z.object({
    maxAnnualBase: z.number().positive(),
    minAnnualBase: z.number().positive(),
    employer: ssRatesSchema,
    employee: ssRatesSchema,
    atEpDefaultRate: z.number().min(0).max(1),
  }),
  irpf: z.object({
    stateScale: z.array(taxBracketSchema).min(1),
    regionalScales: z.record(regionCodeSchema, z.array(taxBracketSchema)),
    personalMinimum: z.number().positive(),
    childMinimums: z.array(z.number().positive()).min(4),
    childUnder3Extra: z.number().positive(),
    workIncomeReduction: workIncomeReductionSchema,
    otherDeductibleExpenses: z.number().nonnegative(),
  }),
  consumption: z.object({
    vatEffectiveRate: z.number().min(0).max(1),
    exciseEffectiveRate: z.number().min(0).max(1),
  }),
  meta: z.object({
    sources: z.array(sourceRefSchema),
    notes: z.string(),
  }),
});

export type TaxParams = z.infer<typeof taxParamsSchema>;

export const spendingFunctionSchema = z.object({
  code: z.string(),
  name: z.string(),
  amount: z.number().nonnegative(),
  highlight: z.boolean().optional(),
  subfunctions: z
    .array(
      z.object({
        code: z.string(),
        name: z.string(),
        amount: z.number().nonnegative(),
        highlight: z.boolean().optional(),
        description: z.string().optional(),
      }),
    )
    .optional(),
  description: z.string(),
});

export type SpendingFunction = z.infer<typeof spendingFunctionSchema>;

export const spendingDataSchema = z
  .object({
    year: z.number(),
    total: z.number().positive(),
    functions: z.array(spendingFunctionSchema).length(10),
    meta: z.object({
      sources: z.array(sourceRefSchema),
      notes: z.string(),
    }),
  })
  .superRefine((data, ctx) => {
    for (const fn of data.functions) {
      if (!fn.subfunctions?.length) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Function ${fn.code} must have subfunctions`,
          path: ['functions'],
        });
        continue;
      }

      const subSum = fn.subfunctions.reduce((acc, sub) => acc + sub.amount, 0);
      if (Math.abs(subSum - fn.amount) > 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Function ${fn.code} subfunctions sum ${subSum} but amount is ${fn.amount}`,
          path: ['functions'],
        });
      }
    }
  });

export type SpendingData = z.infer<typeof spendingDataSchema>;

export function bracket(upTo: number | null, ratePercent: number): TaxBracket {
  return { upTo, rate: ratePercent / 100 };
}
