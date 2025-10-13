import { z } from 'zod';

export const nonceSchema = z.object({
  message: z.string(),
  nonce: z.string(),
});

export const verifySchema = z.object({
  token: z.string(),
  user: z
    .object({
      address: z.string(),
    })
    .optional(),
});

export type Nonce = z.infer<typeof nonceSchema>;
export type VerifyResult = z.infer<typeof verifySchema>;
