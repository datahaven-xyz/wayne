import { z } from 'zod';

const paymentStreamSchema = z.object({
  provider: z.string(),
  providerType: z.enum(['msp', 'bsp']),
  totalAmountPaid: z.string(),
  costPerTick: z.string(),
});

export const paymentStreamsSchema = z.object({
  streams: z.array(paymentStreamSchema),
});
