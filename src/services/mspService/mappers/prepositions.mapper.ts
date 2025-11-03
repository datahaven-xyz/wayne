import type { ValueProp } from '@storagehub-sdk/msp-client';
import {
  type ValueProposition,
  valuePropositionsSchema,
} from '@/services/mspService/schemas/prepositions.schema';
import type { DappValuePreposition } from '@/services/mspService/types';

export function mapValueProposition(
  parsed: ValueProposition,
): DappValuePreposition {
  return {
    id: parsed.id,
    valueProp: {
      pricePerGbPerBlock: parsed.value_prop.pricePerGbPerBlock,
      commitment: parsed.value_prop.commitment,
      bucketDataLimit: parsed.value_prop.bucketDataLimit,
      available: parsed.value_prop.available,
    },
  };
}

export function mapValuePropositions(dto: ValueProp[]): DappValuePreposition[] {
  const parsed = valuePropositionsSchema.parse(dto);
  return parsed.map(mapValueProposition);
}
