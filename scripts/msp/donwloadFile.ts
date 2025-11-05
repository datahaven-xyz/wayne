import process from 'node:process';
import { MspClient, type Session } from '@storagehub-sdk/msp-client';
import { createWalletClient, http } from 'viem';
import { mnemonicToAccount } from 'viem/accounts';

function readSeed(): string {
  const mnemonic = process.env.TEST_SEED;
  if (!mnemonic) throw new Error('TEST_SEED env var (mnemonic) is required');
  return mnemonic;
}

function createViemChain(chainId: number, rpcUrl: string) {
  return {
    id: chainId,
    name: `chain-${chainId}`,
    nativeCurrency: { name: 'Native', symbol: 'NATIVE', decimals: 18 },
    rpcUrls: { default: { http: [rpcUrl] } },
  } as const;
}

async function authenticateMspClient(
  mspBaseUrl: string,
  rpcUrl: string,
  chainId: number,
) {
  const mnemonic = readSeed();
  const chain = createViemChain(chainId, rpcUrl);
  const account = mnemonicToAccount(mnemonic);
  const address = account.address as string;
  const walletClient = createWalletClient({
    account,
    chain,
    transport: http(rpcUrl),
  });

  const sessionProvider = async (): Promise<Session> => ({
    token: '',
    user: { address },
  });
  const client = await MspClient.connect(
    { baseUrl: mspBaseUrl },
    sessionProvider,
  );
  await client.auth.SIWE(walletClient);

  return { mspClient: client, address };
}

async function main() {
  const baseUrl = 'https://deo-dh-backend.testnet.datahaven-infra.network';
  const rpcUrl = 'https://services.datahaven-testnet.network/testnet';
  const chainId = 1288;
  const bucketId =
    '3b0eb1d989f299f2158d27dc7c37c67a6119f71886ba9c892ed263608cb38188';
  const fileKey =
    'e8ce2a70c51bcf4985962fbf29d05dfa06fbc59cd38c5812f675969f6d4a8cc2';

  const { mspClient, address } = await authenticateMspClient(
    baseUrl,
    rpcUrl,
    chainId,
  );
  if (address) console.log('Authenticated as:', address);

  const file = await mspClient.files.downloadFile(fileKey);
  console.log(result);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Download script failed:', err);
    process.exit(1);
  });
