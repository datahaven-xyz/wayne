import type { UploadReceipt } from '@storagehub-sdk/msp-client';
import { uploadReceiptSchema } from '../schemas/upload.schemas';
import type { MspUploadReceipt } from '../types';

export function mapUploadReceipt(dto: UploadReceipt): MspUploadReceipt {
  const parsed = uploadReceiptSchema.parse(dto);

  return {
    bucketId: parsed.bucketId,
    fileKey: parsed.fileKey,
    fingerprint: parsed.fingerprint,
    location: parsed.location,
    status: parsed.status,
  };
}
