import { z } from 'zod';

export const infoSchema = z
  .object({
    client: z.string(),
    version: z.string(),
    mspId: z.string(),
    multiaddresses: z.array(z.string()),
    ownerAccount: z.string(),
    paymentAccount: z.string(),
    status: z.string(),
    activeSince: z.number(),
    uptime: z.string(),
  })
  .strict();

export type InfoDto = z.infer<typeof infoSchema>;
