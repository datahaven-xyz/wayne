import type { DappPaymentStream } from '@/services/mspService/types';
import type { ProviderStatus } from '@/utils/provider';

export type ProviderRole = DappPaymentStream['providerType'];

export interface ProviderMetadata {
  address: string;
  role: ProviderRole;
  providerId?: string;
  displayName: string;
  status: ProviderStatus;
  endpoint?: string;
  multiaddresses: string[];
  rawCapacity?: string;
  rawCapacityUsed?: string;
  capacityLabel?: string;
  capacityUsedLabel?: string;
  capacityUsedPercent?: number;
  ownerAccount?: string;
  paymentAccount?: string;
  reputationWeight?: number;
  signUpBlock?: number;
  // MSP-only fields
  amountOfBuckets?: number;
  amountOfValueProps?: number;
}

export interface ProviderEntry {
  address: string;
  role: ProviderRole;
}
