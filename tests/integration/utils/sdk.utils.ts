import { MspClient, type Session } from '@storagehub-sdk/msp-client';
import { readSeed } from 'tests/common.utils';
import { createPublicClient, createWalletClient, http } from 'viem';
import { mnemonicToAccount } from 'viem/accounts';
import type { ChainConfig } from '@/config/config.interfaces';
import { createViemChain } from '@/utils/createChain';

export async function authenticateMspClient(chainConfig: ChainConfig) {
  const mnemonic = readSeed();
  const chain = createViemChain(chainConfig);
  const account = mnemonicToAccount(mnemonic);
  const address = account.address as string;
  const walletClient = createWalletClient({
    account,
    chain,
    transport: http(chainConfig.http),
  });

  const publicClient = createPublicClient({
    chain,
    transport: http(chainConfig.http),
  });

  const authClient = await MspClient.connect(
    { baseUrl: chainConfig.mspUrl },
    async () => undefined,
  );

  const session = await authClient.auth.SIWE(walletClient);
  const sessionProvider = async (): Promise<Session> => session;

  const mspClient = await MspClient.connect(
    { baseUrl: chainConfig.mspUrl },
    sessionProvider,
  );

  return { mspClient, address, walletClient, publicClient };
}
