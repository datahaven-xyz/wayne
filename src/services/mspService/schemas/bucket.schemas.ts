import { z } from 'zod';

export const bucketSchema = z.object({
  bucketId: z.string(),
  name: z.string(),
  isPublic: z.boolean(),
  fileCount: z.number(),
  root: z.string(),
  sizeBytes: z.number(),
  valuePropId: z.string(),
});

export type BucketDto = z.infer<typeof bucketSchema>;
