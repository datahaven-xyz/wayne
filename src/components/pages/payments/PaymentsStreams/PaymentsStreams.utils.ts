import type { DappPaymentStream } from '@/services/mspService/types';

interface AggregatedStream {
  stream: DappPaymentStream;
  count: number;
}

export function aggregateStreams(
  streams: DappPaymentStream[],
): AggregatedStream[] {
  const streamMap = new Map<string, AggregatedStream>();

  for (const stream of streams) {
    const key = `${stream.provider}-${stream.providerType}`;
    const existing = streamMap.get(key);

    if (existing) {
      existing.count += 1;
      existing.stream.costPerTick = (
        BigInt(existing.stream.costPerTick) + BigInt(stream.costPerTick)
      ).toString();
      existing.stream.totalAmountPaid = (
        BigInt(existing.stream.totalAmountPaid) + BigInt(stream.totalAmountPaid)
      ).toString();
    } else {
      streamMap.set(key, { stream, count: 1 });
    }
  }

  return Array.from(streamMap.values());
}
