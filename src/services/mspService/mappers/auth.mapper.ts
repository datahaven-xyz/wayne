import type { NonceResponse, VerifyResponse } from '@storagehub-sdk/msp-client';
import { nonceSchema, verifySchema } from '../schemas/auth.schemas';
import type { DappMspNonce, DappMspVerifyResult } from '../types';

export function mapNonce(dto: NonceResponse): DappMspNonce {
  const parsed = nonceSchema.parse(dto);

  return {
    message: parsed.message,
  };
}

export function mapVerify(dto: VerifyResponse): DappMspVerifyResult {
  const parsed = verifySchema.parse(dto);

  return {
    token: parsed.token,
    user: parsed.user,
  };
}
