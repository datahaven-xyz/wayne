import { healthSchema } from '../schemas/health.schemas';
import type { DappMspHealth } from '../types';

export function mapHealth(dto: unknown): DappMspHealth {
  const parsed = healthSchema.parse(dto);

  return {
    status: parsed.status,
    lastChecked: parsed.lastChecked,
    components: parsed.components,
  };
}
