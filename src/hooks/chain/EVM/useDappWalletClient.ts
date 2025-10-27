import { useWalletClient } from 'wagmi';
import { useChainConfig } from '@/hooks/useChainConfig';

export function useDappWalletClient() {
  const chain = useChainConfig();

  const { data: walletClient, ...rest } = useWalletClient({
    chainId: chain.id,
  });

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useWalletClient.ts:11 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* walletClient = ');
  console.log(walletClient);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useWalletClient.ts:22 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* chain.id, = ');
  console.log(chain.id);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  return {
    walletClient,
    ...rest,
  };
}
