import z from 'zod';

export const BspMetadataSchema = z.object({
  capacity: z.number().int().min(0),
  capacityUsed: z.number().int().min(0),
  multiaddresses: z.array(z.string().regex(/^0x[a-fA-F0-9]+$/)).min(1),
  root: z.string().regex(/^0x[a-fA-F0-9]{64}$/),
  lastCapacityChange: z.number().int().min(0),
  ownerAccount: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  paymentAccount: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
  reputationWeight: z.number().int().min(0),
  signUpBlock: z.number().int().min(0),
});

export type BspMetadata = z.infer<typeof BspMetadataSchema>;
