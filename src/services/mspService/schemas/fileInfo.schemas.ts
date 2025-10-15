import { z } from 'zod';

export const fileInfoSchema = z.object({
  fileKey: z.string(),
  fingerprint: z.string(),
  bucketId: z.string(),
  name: z.string().optional(),
  location: z.string(),
  size: z.number(),
  isPublic: z.boolean(),
  uploadedAt: z.date(),
});
