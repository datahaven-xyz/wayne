import process from 'node:process';
import { MspClient, type Session } from '@storagehub-sdk/msp-client';
import { createWalletClient, http } from 'viem';
import { mnemonicToAccount } from 'viem/accounts';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';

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

  const authSessionProvider = async (): Promise<Session> => ({
    token: '',
    user: { address },
  });
  const authClient = await MspClient.connect(
    { baseUrl: mspBaseUrl },
    authSessionProvider,
  );

  const session = await authClient.auth.SIWE(walletClient);
  const sessionProvider = async (): Promise<Session> => session;

  const mspClient = await MspClient.connect(
    { baseUrl: mspBaseUrl },
    sessionProvider,
  );

  return { mspClient, address };
}

async function main() {
  const chain = getChainConfig(ChainKey.STAGENET);

  const fileKey =
    '768017497f94333097b2938b7118b8dc1402585801c1ee460e77e51bef1a7a63';

  const { mspClient, address } = await authenticateMspClient(
    chain.mspUrl,
    chain.http,
    chain.id,
  );
  if (address) console.log('Authenticated as:', address);

  const file = await mspClient.files.downloadFile(fileKey);
  console.log('downloadFile response object:', file);

  if (!file || !file.stream) {
    throw new Error('Failed to get file or file.stream from downloadFile');
  }

  console.log('File stream found. Attempting to consume stream...');

  // Get a reader to consume the Web Stream
  const reader = file.stream.getReader();
  let totalBytes = 0;

  try {
    while (true) {
      // Read a chunk from the stream
      const { done, value } = await reader.read();

      // console.log('value = ', value);
      // console.log('done = ', done);
      // console.log('totalBytes = ', totalBytes);
      // console.log('value.length = ', value?.length);
      // console.log('value.length = ', value?.length);

      if (done) {
        // The stream has finished
        console.log('\nStream finished.');
        break;
      }

      // value is a Uint8Array
      if (value) {
        totalBytes += value.length;
        // Log progress, but not every single time to avoid spam
        if (totalBytes % (1024 * 1024) < value.length) {
          console.log(`... read ${totalBytes} bytes ...`);
        }
      }
    }

    console.log('\n--- TEST COMPLETE ---');
    console.log(`Successfully consumed stream. Total bytes: ${totalBytes}`);
  } catch (streamError) {
    console.error('\nError while reading stream:', streamError);
    // Rethrow to make the script exit with an error code
    throw streamError;
  } finally {
    reader.releaseLock();
    console.log('Stream reader lock released.');
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Download script failed:', err);
    process.exit(1);
  });
