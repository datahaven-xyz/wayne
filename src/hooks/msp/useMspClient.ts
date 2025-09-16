import { useQuery } from '@tanstack/react-query';
import { mspService } from '@/services/dhSdkService';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { useMspAuth, useMspAuthToken } from '@/state/mspAuth/mspAuth.hooks';

export function useMspClient() {
  const chainKey = useSelectedChainKey();
  const token = useMspAuthToken(chainKey);

  const test = useMspAuth();

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useMspClient.ts:10 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* token = ');
  console.log(token);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useMspClient.ts:21 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* test = ');
  console.log(test);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log({ chainKey, keys: Object.keys(test ?? {}) });

  const { data } = useQuery({
    queryKey: ['mspClient', chainKey],
    // queryFn: () => mspService.createMockClient(), // TODO: change to createClient when MSP is ready
    queryFn: () => mspService.createClient('http://127.0.0.1:8080'), // TODO: change to createClient when MSP is ready
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
  });

  return data;
}
