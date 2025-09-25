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

export function useMspPrepositions() {
  const api = useApi();
  const { mspId } = useChainConfig();

  const { data, isError, error, ...rest } = useQuery({
    queryKey: ['msp-prepositions', api, mspId],
    queryFn: () =>
      api?.call.storageProvidersApi.queryValuePropositionsForMsp(mspId),
    staleTime: Number.POSITIVE_INFINITY,
    retry: 3,
    enabled: Boolean(api) && Boolean(mspId),
  });

  const jsonData = data?.toJSON() as unknown as MspPreposition[];
  const parsedData = MspPrepositionArraySchema.safeParse(jsonData);

  if (parsedData.error || isError) {
    console.error(
      'Got error while Getting queryValuePropositionsForMsp',
      parsedData.error || error,
    );
  }

  return {
    mspPreposition: parsedData.data?.[0],
    isError: isError || parsedData.error,
    error: error || parsedData.error,
    ...rest,
  };
}
