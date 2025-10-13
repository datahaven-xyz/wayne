import { z } from 'zod';

const componentSchema = z.object({
  status: z.string(),
  details: z.string().optional(),
});

export const healthSchema = z.object({
  status: z.enum(['healthy', 'degraded', 'unhealthy']).or(z.string()),
  lastChecked: z.string().optional(),
  components: z.record(z.string(), componentSchema).optional(),
});

export type HealthDto = z.infer<typeof healthSchema>;
