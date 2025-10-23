import type { Vec } from '@polkadot/types';
import type { Codec } from '@polkadot/types/types';
import { useQuery } from '@tanstack/react-query';
import z from 'zod';
import { useApi } from '@/hooks/chain/substrate/useApi';
import { useChainConfig } from '@/hooks/useChainConfig';

const ValuePropSchema = z.object({
  pricePerGigaUnitOfDataPerBlock: z.number(),
  commitment: z.string(),
  bucketDataLimit: z.number(),
  available: z.boolean(),
});
const MspPrepositionSchema = z.object({
  id: z.string(),
  valueProp: ValuePropSchema,
});
const MspPrepositionArraySchema = z.array(MspPrepositionSchema).optional();

type MspPreposition = z.infer<typeof MspPrepositionSchema>;

export function transformPreposition(data: Vec<Codec>) {
  const jsonData = data?.toJSON() as unknown as MspPreposition[];
  const parsedData = MspPrepositionArraySchema.safeParse(jsonData);

  return parsedData;
}

export function useMspPrepositions() {
  const api = useApi();
  const chainConfig = useChainConfig();

  const { data, isError, error, ...rest } = useQuery({
    queryKey: ['msp-prepositions', api, chainConfig],
    queryFn: () =>
      api?.call.storageProvidersApi.queryValuePropositionsForMsp(
        chainConfig.mspId,
      ),
    retry: 3,
    enabled: Boolean(api) && Boolean(chainConfig.mspId),
    select: (data) => transformPreposition(data as Vec<Codec>),
  });

  if (data?.error || isError) {
    console.error(
      'Got error while Getting queryValuePropositionsForMsp',
      data?.error || error,
    );
  }

  return {
    ...rest,
    mspPreposition: data?.data?.[0],
    isError: isError || data?.error,
    error: error || data?.error,
  };
}
