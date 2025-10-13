import type { DownloadResult } from '@storagehub-sdk/msp-client';
import { downloadResultSchema } from '../schemas/download.schemas';
import type { MspDownloadResult } from '../types';

export function mapDownloadResult(dto: DownloadResult): MspDownloadResult {
  const parsed = downloadResultSchema.parse(dto);
  return {
    status: parsed.status,
    contentType: parsed.contentType,
    contentRange: parsed.contentRange,
    contentLength: parsed.contentLength,
    stream: parsed.stream,
  };
}
