import type { Session } from '@storagehub-sdk/msp-client';
import { siweSchema } from '../schemas/auth.schemas';
import type { DappMspSIWEResult } from '../types';

export function mapSIWE(dto: Session): DappMspSIWEResult {
  const parsed = siweSchema.parse(dto);

  return {
    token: parsed.token,
    user: parsed.user,
  };
}
