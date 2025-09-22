import { z } from 'zod';

export const createSchema = z.object({
  insuredId: z.string().regex(/^\d{5}$/, 'insuredId debe tener 5 dígitos'),
  scheduleId: z.number().int().nonnegative(),
  countryISO: z.enum(['PE','CL'])
});
