import { z } from 'zod';

export const downloadResultSchema = z.object({
  status: z.number(),
  contentType: z.string().nullable().optional(),
  contentRange: z.string().nullable().optional(),
  contentLength: z.number().nullable().optional(),
  stream: z.custom<ReadableStream<Uint8Array>>(),
});

export type DownloadResultDto = z.infer<typeof downloadResultSchema>;
