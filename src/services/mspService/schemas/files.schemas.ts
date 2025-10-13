import type { FileListResponse, FileTree } from '@storagehub-sdk/msp-client';
import { z } from 'zod';

export const fileEntrySchema: z.ZodType<FileTree> = z.lazy(() =>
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

export type FileListDto = FileListResponse;
