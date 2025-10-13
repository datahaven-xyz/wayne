import { z } from 'zod';
import { bucketSchema } from './bucket.schemas';

export const bucketsSchema = z.array(bucketSchema);

export type BucketsDto = z.infer<typeof bucketsSchema>;
