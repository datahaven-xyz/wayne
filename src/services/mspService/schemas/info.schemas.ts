import { z } from 'zod';

export const infoSchema = z
  .object({
    // Leaving flexible; log in SignInPage suggests arbitrary info shape
    // Define fields as they stabilize
  })
  .passthrough();

export type InfoDto = z.infer<typeof infoSchema>;
