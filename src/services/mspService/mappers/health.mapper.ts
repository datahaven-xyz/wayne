import { healthSchema } from '../schemas/health.schemas';
import type { MspHealth } from '../types';

export function mapHealth(dto: unknown): MspHealth {
  const parsed = healthSchema.parse(dto);

  return {
    status: parsed.status,
    lastChecked: parsed.lastChecked,
    components: parsed.components,
  };
}
