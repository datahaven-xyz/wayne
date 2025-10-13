import type { NonceResponse, VerifyResponse } from '@storagehub-sdk/msp-client';
import { nonceSchema, verifySchema } from '../schemas/auth.schemas';
import type { MspNonce, MspVerifyResult } from '../types';

export function mapNonce(dto: NonceResponse): MspNonce {
  return nonceSchema.parse(dto) as MspNonce;
}

export function mapVerify(dto: VerifyResponse): MspVerifyResult {
  return verifySchema.parse(dto) as MspVerifyResult;
}
