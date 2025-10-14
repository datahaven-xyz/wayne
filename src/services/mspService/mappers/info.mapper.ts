import type { InfoResponse } from '@storagehub-sdk/msp-client';
import { infoSchema } from '@/services/mspService/schemas/info.schemas';
import type { DappMspInfo } from '../types';

export function mapMspInfo(dto: InfoResponse): DappMspInfo {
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
