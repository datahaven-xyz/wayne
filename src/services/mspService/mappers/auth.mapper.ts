import { nonceSchema, verifySchema } from '../schemas/auth.schemas';
import type { MspNonce, MspVerifyResult } from '../types';

export function mapNonce(dto: unknown): MspNonce {
  return nonceSchema.parse(dto) as MspNonce;
}

export function mapVerify(dto: unknown): MspVerifyResult {
  return verifySchema.parse(dto) as MspVerifyResult;
}
