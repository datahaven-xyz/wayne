import type { DownloadResult } from '@storagehub-sdk/msp-client';
import { downloadResultSchema } from '../schemas/download.schemas';
import type { MspDownloadResult } from '../types';

export function mapDownloadResult(dto: DownloadResult): MspDownloadResult {
  const parsed = downloadResultSchema.parse(dto);
  return parsed as unknown as MspDownloadResult;
}
