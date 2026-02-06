import type { ApiPromise } from '@polkadot/api';
import type { Option } from '@polkadot/types';
import type {
  PalletStorageProvidersBackupStorageProvider,
  PalletStorageProvidersMainStorageProvider,
} from '@polkadot/types/lookup';
import type { Codec } from '@polkadot/types/types';
import { ellipsis } from '@/utils/address';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { decodeMultiaddress } from '@/utils/multiaddress';
import { calculateBigIntPercentage, toSafeNumber } from '@/utils/number';
import type { ProviderStatus } from '@/utils/provider';
import type { ProviderEntry, ProviderMetadata, ProviderRole } from './types';

type ProviderStruct =
  | PalletStorageProvidersBackupStorageProvider
  | PalletStorageProvidersMainStorageProvider;

const buildMetadata = (params: {
  providerStruct?: ProviderStruct;
  address: string;
  role: ProviderRole;
  status?: ProviderStatus;
}): ProviderMetadata => {
  const { providerStruct, address, role, status: providedStatus } = params;

  const struct = providerStruct;
  const multiaddresses: string[] = struct?.multiaddresses
    ? Array.from(struct.multiaddresses).map((ma) => decodeMultiaddress(ma))
    : [];

  const endpoint = multiaddresses.find((item) => Boolean(item));
  const providerFound = Boolean(struct);
  const status: ProviderStatus =
    providedStatus ?? (providerFound ? 'active' : 'unknown');
  const capacityValue = struct?.capacity?.toString();
  const capacityUsedValue = struct?.capacityUsed?.toString();
  const safeCapacity = toSafeNumber(capacityValue);
  const safeCapacityUsed = toSafeNumber(capacityUsedValue);
  const capacityLabel =
    safeCapacity !== undefined ? formatFileSize(safeCapacity) : undefined;
  const capacityUsedLabel =
    safeCapacityUsed !== undefined
      ? formatFileSize(safeCapacityUsed)
      : undefined;
  const capacityUsedPercent = calculateBigIntPercentage(
    capacityUsedValue,
    capacityValue,
  );

  // BSP-only field
  const reputationWeight =
    struct && 'reputationWeight' in struct
      ? toSafeNumber(struct.reputationWeight.toString())
      : undefined;

  // Common field
  const signUpBlock = struct
    ? toSafeNumber(struct.signUpBlock.toString())
    : undefined;

  // MSP-only fields
  const amountOfBuckets =
    struct && 'amountOfBuckets' in struct
      ? toSafeNumber(struct.amountOfBuckets.toString())
      : undefined;

  const amountOfValueProps =
    struct && 'amountOfValueProps' in struct
      ? toSafeNumber(struct.amountOfValueProps.toString())
      : undefined;

  return {
    address,
    role,
    displayName: endpoint || ellipsis(address, 6, 4),
    status,
    endpoint,
    multiaddresses,
    rawCapacity: capacityValue,
    rawCapacityUsed: capacityUsedValue,
    capacityLabel,
    capacityUsedLabel,
    capacityUsedPercent,
    ownerAccount: struct?.ownerAccount?.toString(),
    paymentAccount: struct?.paymentAccount?.toString(),
    reputationWeight,
    signUpBlock,
    amountOfBuckets,
    amountOfValueProps,
  } satisfies ProviderMetadata;
};

const fetchProviderStatus = async (
  api: ApiPromise,
  address: string,
  role: ProviderRole,
): Promise<ProviderStatus> => {
  try {
    const providerId =
      role === 'msp'
        ? { MainStorageProvider: address }
        : { BackupStorageProvider: address };

    const [insolventResult, awaitingTopUpResult] = await Promise.all([
      api.query.providers.insolventProviders(providerId),
      api.query.providers.awaitingTopUpFromProviders(providerId),
    ]);

    if ((insolventResult as Option<Codec>).isSome) {
      return 'insolvent';
    }

    if ((awaitingTopUpResult as Option<Codec>).isSome) {
      return 'awaitingTopUp';
    }

    return 'active';
  } catch (error) {
    console.warn('Failed to fetch provider status', error);
    return 'unknown';
  }
};

export const fetchProviderMetadata = async (
  api: ApiPromise,
  entry: ProviderEntry,
): Promise<ProviderMetadata> => {
  const { address, role } = entry;
  try {
    const [providerStructOption, status] = await Promise.all([
      role === 'msp'
        ? api.query.providers.mainStorageProviders(address)
        : api.query.providers.backupStorageProviders(address),
      fetchProviderStatus(api, address, role),
    ]);

    // The API returns different Option types based on role, but both provider
    // structs share common fields. Cast via unknown to handle the union.
    const providerStruct = (
      providerStructOption.isSome ? providerStructOption.unwrap() : undefined
    ) as ProviderStruct | undefined;

    return buildMetadata({
      providerStruct,
      address,
      role,
      status,
    });
  } catch (error) {
    console.warn('Failed to fetch provider metadata', error);
    return {
      address,
      role,
      status: 'unknown',
      displayName: ellipsis(address, 6, 4),
      multiaddresses: [],
    } satisfies ProviderMetadata;
  }
};
