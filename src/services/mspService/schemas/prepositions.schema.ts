import z from 'zod';

export const valuePropositionSchema = z.object({
  id: z.string(),
  value_prop: z.object({
    pricePerGbPerBlock: z.number(),
    commitment: z.array(z.number()),
    bucketDataLimit: z.number(),
    available: z.boolean(),
  }),
});

export const valuePropositionsSchema = z.array(valuePropositionSchema);

export type ValueProposition = z.infer<typeof valuePropositionSchema>;
export type ValuePropositions = z.infer<typeof valuePropositionsSchema>;
