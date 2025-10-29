import type { FileTree } from '@storagehub-sdk/msp-client';
import { z } from 'zod';

const fileTreeSchema: z.ZodType<FileTree> = z.lazy(() =>
  z.union([
    z.object({
      type: z.literal('file'),
      name: z.string(),
      fileKey: z.string(),
      sizeBytes: z.number(),
      status: z.enum(['inProgress', 'ready', 'expired', 'deletionInProgress']),
    }),
    z.object({
      type: z.literal('folder'),
      name: z.string(),
      children: z.array(fileTreeSchema).default([]),
    }),
  ]),
);

export const fileListResponseSchema = z.object({
  bucketId: z.string(),
  files: z.array(
    z.object({
      name: z.string(),
      type: z.literal('folder'),
      children: z.array(fileTreeSchema).default([]),
    }),
  ),
});
