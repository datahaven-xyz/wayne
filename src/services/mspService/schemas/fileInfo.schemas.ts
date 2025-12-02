import { z } from 'zod';
import { hexPrefixedStringSchema } from '@/services/mspService/schemas/common';

export const fileInfoSchema = z.object({
  fileKey: hexPrefixedStringSchema,
  fingerprint: hexPrefixedStringSchema,
  bucketId: hexPrefixedStringSchema,
  name: z.string().optional(),
  location: z.string(),
  size: z.number(),
  isPublic: z.boolean(),
  uploadedAt: z.date(),
  blockHash: hexPrefixedStringSchema,
  txHash: hexPrefixedStringSchema.optional(),
});
