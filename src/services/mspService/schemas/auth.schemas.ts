import { z } from 'zod';

export const siweSchema = z.object({
  token: z.string(),
  user: z
    .object({
      address: z.string(),
    })
    .optional(),
});
