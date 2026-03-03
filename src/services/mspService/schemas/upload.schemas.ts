import { z } from 'zod';
import { hexPrefixedStringSchema } from '@/services/mspService/schemas/common';

export const uploadReceiptSchema = z.object({
  // TODO: fix after the SDK is updated
  // bucketId: hexPrefixedStringSchema,
  bucketId: z.string(),
  fileKey: hexPrefixedStringSchema,
  fingerprint: hexPrefixedStringSchema,
  location: z.string(),
  status: z.string(),
});
