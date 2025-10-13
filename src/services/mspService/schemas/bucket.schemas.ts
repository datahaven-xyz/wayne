import { z } from 'zod';

const bucketSchema = z.object({
  bucketId: z.string(),
  name: z.string(),
  isPublic: z.boolean(),
  fileCount: z.number(),
  root: z.string(),
  sizeBytes: z.number(),
  valuePropId: z.string(),
});

export const bucketsSchema = z.array(bucketSchema);
