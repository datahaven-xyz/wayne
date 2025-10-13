import { z } from 'zod';

export const uploadReceiptSchema = z.object({
  bucketId: z.string(),
  fileKey: z.string(),
  fingerprint: z.string(),
  location: z.string(),
  status: z.string(),
});

export type UploadReceiptDto = z.infer<typeof uploadReceiptSchema>;
