import type { FileTree } from '@storagehub-sdk/msp-client';
import { z } from 'zod';
import { hexPrefixedStringSchema } from '@/services/mspService/schemas/common';

const fileTreeSchema: z.ZodType<FileTree> = z.lazy(() =>
  z.union([
    z.object({
      type: z.literal('file'),
      name: z.string(),
      fileKey: hexPrefixedStringSchema,
      sizeBytes: z.number(),
      status: z.enum([
        'inProgress',
        'ready',
        'expired',
        'deletionInProgress',
        'rejected',
        'revoked',
      ]),
      uploadedAt: z.date(),
    }),
    z.object({
      type: z.literal('folder'),
      name: z.string(),
      children: z.array(fileTreeSchema).default([]),
    }),
  ]),
);

const rootTreeSchema = z.object({
  name: z.string(),
  children: z.array(fileTreeSchema).default([]),
});

export const fileListResponseSchema = z.object({
  bucketId: hexPrefixedStringSchema,
  tree: rootTreeSchema,
});
