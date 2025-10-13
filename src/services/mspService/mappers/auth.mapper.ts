import type { NonceResponse, VerifyResponse } from '@storagehub-sdk/msp-client';
import { nonceSchema, verifySchema } from '../schemas/auth.schemas';
import type { MspNonce, MspVerifyResult } from '../types';

export function mapNonce(dto: NonceResponse): MspNonce {
  const parsed = nonceSchema.parse(dto);

  return {
    message: parsed.message,
  };
}

export function mapVerify(dto: VerifyResponse): MspVerifyResult {
  const parsed = verifySchema.parse(dto);

  return {
    token: parsed.token,
    user: parsed.user,
  };
}
