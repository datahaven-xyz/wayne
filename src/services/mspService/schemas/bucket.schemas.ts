import { z } from 'zod';
import { hexPrefixedStringSchema } from '@/services/mspService/schemas/common';

const bucketSchema = z.object({
  bucketId: hexPrefixedStringSchema,
  name: z.string(),
  isPublic: z.boolean(),
  fileCount: z.number(),
  root: hexPrefixedStringSchema,
  sizeBytes: z.number(),
  valuePropId: hexPrefixedStringSchema,
});

export const bucketsSchema = z.array(bucketSchema);
