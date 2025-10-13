import { z } from 'zod';

// Recursive schema to model folder children structure
export const fileEntrySchema: z.ZodType<any> = z.lazy(() =>
  z.union([
    z.object({
      type: z.literal('file'),
      name: z.string(),
      fileKey: z.string(),
      sizeBytes: z.number(),
    }),
    z.object({
      type: z.literal('folder'),
      name: z.string(),
      children: z.array(fileEntrySchema).default([]),
    }),
  ]),
);

export const fileListResponseSchema = z.object({
  bucketId: z.string(),
  files: z.array(
    z.object({
      name: z.string(),
      type: z.literal('folder'),
      children: z.array(fileEntrySchema).default([]),
    }),
  ),
});

export type FileEntry = z.infer<typeof fileEntrySchema>;
export type FileListDto = z.infer<typeof fileListResponseSchema>;
