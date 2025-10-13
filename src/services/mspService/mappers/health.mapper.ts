import { healthSchema } from '../schemas/health.schemas';
import type { MspHealth } from '../types';

export function mapHealth(dto: unknown): MspHealth {
  return healthSchema.parse(dto) as MspHealth;
}
