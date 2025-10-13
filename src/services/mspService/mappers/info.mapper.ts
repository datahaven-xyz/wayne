import type { InfoResponse } from '@storagehub-sdk/msp-client';
import { infoSchema } from '@/services/mspService/schemas/info.schemas';
import type { MspInfo } from '../types';

export function mapMspInfo(dto: InfoResponse): MspInfo {
  const parsed = infoSchema.parse(dto);

  return {
    client: parsed.client,
    version: parsed.version,
    mspId: parsed.mspId,
    multiaddresses: parsed.multiaddresses,
    ownerAccount: parsed.ownerAccount,
    paymentAccount: parsed.paymentAccount,
    status: parsed.status,
    activeSince: parsed.activeSince,
    uptime: parsed.uptime,
  };
}
