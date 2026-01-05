import type { StatsResponse } from '@storagehub-sdk/msp-client';
import { statsSchema } from '@/services/mspService/schemas/stats.schemas';
import type { DappMspStats } from '../types';

export function mapMspStats(dto: StatsResponse): DappMspStats {
  const parsed = statsSchema.parse(dto);

  return {
    capacity: parsed.capacity,
    activeUsers: parsed.activeUsers,
    bucketsAmount: parsed.bucketsAmount,
    lastCapacityChange: parsed.lastCapacityChange,
    valuePropsAmount: parsed.valuePropsAmount,
  };
}
