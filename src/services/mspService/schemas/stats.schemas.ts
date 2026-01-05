import { z } from 'zod';

export const statsSchema = z
  .object({
    capacity: z.object({
      totalBytes: z.string(),
      availableBytes: z.string(),
      usedBytes: z.string(),
    }),
    activeUsers: z.number(),
    lastCapacityChange: z.string(),
    valuePropsAmount: z.string(),
    bucketsAmount: z.string(),
  })
  .strict();
