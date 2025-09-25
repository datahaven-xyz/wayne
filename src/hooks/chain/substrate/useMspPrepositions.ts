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

type MspPreposition = z.infer<typeof MspPrepositionSchema>;

export function useMspPrepositions() {
  const api = useApi();
  const { mspId } = useChainConfig();

  const { data, ...rest } = useQuery({
    queryKey: ['msp-prepositions', api, mspId],
    queryFn: () =>
      api?.call.storageProvidersApi.queryValuePropositionsForMsp(mspId),
    staleTime: Number.POSITIVE_INFINITY,
    retry: 3,
    enabled: Boolean(api) && Boolean(mspId),
  });

  const jsonData = data?.toJSON() as unknown as MspPreposition[];

  const parsedData = jsonData.map((item) => MspPrepositionSchema.parse(item));

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useMspPrepositions.ts:44 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* parsedData = ');
  console.log(parsedData);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  return {
    data: parsedData,
    ...rest,
  };
}
