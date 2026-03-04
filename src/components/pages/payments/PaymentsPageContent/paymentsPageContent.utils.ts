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

const SECONDS_PER_DAY = 86400;

export function getSpentPerDayAnd30Days(
  totalCostPerTick: bigint,
  blockTimeSeconds: number,
): { costPerDay: bigint; costPer30Days: bigint } {
  if (!Number.isFinite(blockTimeSeconds) || blockTimeSeconds <= 0) {
    return { costPerDay: 0n, costPer30Days: 0n };
  }
  const blockTime = BigInt(blockTimeSeconds);
  const costPerDay = (totalCostPerTick * BigInt(SECONDS_PER_DAY)) / blockTime;
  const costPer30Days =
    (totalCostPerTick * BigInt(SECONDS_PER_DAY) * 30n) / blockTime;
  return { costPerDay, costPer30Days };
}
