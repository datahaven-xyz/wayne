export type ProviderStatus =
  | 'active'
  | 'awaitingTopUp'
  | 'insolvent'
  | 'unknown';

export const PROVIDER_STATUS_CONFIG: Record<
  ProviderStatus,
  { label: string; color: string }
> = {
  active: { label: 'Active', color: 'green' },
  awaitingTopUp: { label: 'Awaiting Top-Up', color: 'yellow' },
  insolvent: { label: 'Insolvent', color: 'red' },
  unknown: { label: 'Unknown', color: 'gray' },
};

export const PROVIDER_STATUS_PRIORITY: ProviderStatus[] = [
  'insolvent',
  'awaitingTopUp',
  'active',
  'unknown',
];

interface PaymentStreamLike {
  provider: string;
  providerType: 'msp' | 'bsp';
  totalAmountPaid: string;
  costPerTick: string;
}

interface AggregatedStream {
  provider: string;
  providerType: 'msp' | 'bsp';
  totalAmountPaid: string;
  costPerTick: string;
  streamCount: number;
}

/**
 * Aggregates payment streams by provider address.
 * Sums totalAmountPaid and costPerTick, counts streams per provider.
 * Returns results sorted by totalAmountPaid descending.
 */
export function aggregatePaymentStreams<T extends PaymentStreamLike>(
  streams: T[],
): AggregatedStream[] {
  const grouped = new Map<
    string,
    {
      provider: string;
      providerType: 'msp' | 'bsp';
      totalAmountPaid: bigint;
      costPerTick: bigint;
      streamCount: number;
    }
  >();

  for (const stream of streams) {
    const existing = grouped.get(stream.provider);

    if (existing) {
      existing.totalAmountPaid += BigInt(stream.totalAmountPaid || '0');
      existing.costPerTick += BigInt(stream.costPerTick || '0');
      existing.streamCount += 1;
    } else {
      grouped.set(stream.provider, {
        provider: stream.provider,
        providerType: stream.providerType,
        totalAmountPaid: BigInt(stream.totalAmountPaid || '0'),
        costPerTick: BigInt(stream.costPerTick || '0'),
        streamCount: 1,
      });
    }
  }

  const aggregated: AggregatedStream[] = Array.from(grouped.values()).map(
    (item) => ({
      provider: item.provider,
      providerType: item.providerType,
      totalAmountPaid: item.totalAmountPaid.toString(),
      costPerTick: item.costPerTick.toString(),
      streamCount: item.streamCount,
    }),
  );

  // Sort by totalAmountPaid descending
  aggregated.sort((a, b) => {
    const aAmount = BigInt(a.totalAmountPaid);
    const bAmount = BigInt(b.totalAmountPaid);
    if (bAmount > aAmount) return 1;
    if (bAmount < aAmount) return -1;
    return 0;
  });

  return aggregated;
}
