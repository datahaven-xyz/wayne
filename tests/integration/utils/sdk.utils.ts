import { createReadStream, readFileSync } from 'node:fs';
import { Readable } from 'node:stream';
import { FileManager } from '@storagehub-sdk/core';
import { MspClient, type Session } from '@storagehub-sdk/msp-client';
import { readSeed } from 'tests/common.utils';
import { createPublicClient, createWalletClient, http } from 'viem';
import { mnemonicToAccount } from 'viem/accounts';
import type { ChainConfig } from '@/config/config.interfaces';
import { mspService } from '@/services/mspService';
import type { DappBucket } from '@/services/mspService/types';
import { storageHubService } from '@/services/storageHubService';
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

export async function getClients(chainConfig: ChainConfig) {
  const { mspClient, address, walletClient, publicClient } =
    await authenticateMspClient(chainConfig);

  const storageHubClient = storageHubService.createClient(
    chainConfig,
    walletClient,
  );
  return { mspClient, address, walletClient, publicClient, storageHubClient };
}

export function createInMemoryFile(filePath: string) {
  const buffer = readFileSync(filePath);
  const nodeStream = createReadStream(filePath);
  const webStream = Readable.toWeb(
    nodeStream,
  ) as unknown as ReadableStream<Uint8Array>;

  return {
    buffer,
    fileManager: new FileManager({
      size: buffer.length,
      stream: () => webStream,
    }),
  };
}

export function waitForBucket(
  bucketName: string,
  client: MspClient,
  timeout = 30000,
): Promise<DappBucket> {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      clearInterval(intervalId);
      reject(
        new Error(
          `Bucket "${bucketName}" was not created within ${String(timeout)}ms`,
        ),
      );
    }, timeout);

    const intervalId = setInterval(async () => {
      try {
        const bucketList = await mspService.getBucketList(client);
        const bucket = bucketList.find(
          (currentBucket) => currentBucket.name === bucketName,
        );

        if (bucket) {
          clearInterval(intervalId);
          clearTimeout(timeoutId);
          resolve(bucket);
        }
      } catch (error) {
        clearInterval(intervalId);
        clearTimeout(timeoutId);
        reject(error);
      }
    }, 1000);
  });
}
