import type { DappPaymentStream } from '@/services/mspService/types';

type PaymentStreamTotals = {
  totalPaid: bigint;
  totalCostPerTick: bigint;
};

export function getPaymentStreamTotals(
  streams: DappPaymentStream[],
): PaymentStreamTotals {
  return streams.reduce(
    (totals, stream) => {
      try {
        totals.totalPaid += BigInt(stream.totalAmountPaid ?? '0');
      } catch {
        totals.totalPaid += 0n;
      }

      try {
        totals.totalCostPerTick += BigInt(stream.costPerTick ?? '0');
      } catch {
        totals.totalCostPerTick += 0n;
      }

      return totals;
    },
    { totalPaid: 0n, totalCostPerTick: 0n },
  );
}
