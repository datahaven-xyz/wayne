import { z } from 'zod';

export const nonceSchema = z.object({
  message: z.string(),
});

export const verifySchema = z.object({
  token: z.string(),
  user: z
    .object({
      address: z.string(),
    })
    .optional(),
});
