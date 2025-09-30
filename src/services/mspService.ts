import type { H256 } from '@polkadot/types/interfaces';
import type { FileManager } from '@storagehub-sdk/core';
import {
  type Bucket,
  type FileEntry,
  MspClient,
  type UploadReceipt,
} from '@storagehub-sdk/msp-client';

async function createClient(baseUrl: string): Promise<MspClient> {
  return await MspClient.connect({ baseUrl });
}

async function getBucketList(client: MspClient) {
  const buckets = await client.listBuckets();

  return buckets;
}

async function getHealth(client: MspClient) {
  const buckets = await client.getHealth();

  return buckets;
}

async function getFileList(
  client: MspClient,
  bucketId: string,
  path?: string,
): Promise<FileEntry[]> {
  try {
    // const pathParam = path ?? '/';
    // const result = await client.getFiles(bucketId, { path: pathParam });

    const result = await client.getFiles(bucketId, { path: path });

    // biome-ignore lint/suspicious/noExplicitAny: looks like the type is not correct
    const files = result.files[0].children as any as FileEntry[];

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ mspService.ts:39 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* files = ');
    console.log(files);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ mspService.ts:38 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* result = ');
    console.log(result);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    return files;
  } catch (error) {
    console.error('Get files failed', error);
    throw error;
  }
}

async function uploadFile({
  client,
  bucketId,
  fileKey,
  address,
  fileLocation,
  fileManager,
}: {
  client: MspClient;
  bucketId: string;
  fileKey: H256;
  address: string;
  fileLocation: string;
  fileManager: FileManager;
}): Promise<UploadReceipt> {
  try {
    const bucketIdParam = bucketId;
    const fileKeyParam = fileKey.toHex();
    const fileBlobParam = await fileManager.getFileBlob();
    const addressParam = address;
    const fileLocationParam = fileLocation;

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ mspService.ts uploadFile params ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* bucketId = ', bucketIdParam);
    console.log('* fileKey = ', fileKeyParam);
    console.log('* fileBlob = ', fileBlobParam);
    console.log('* address = ', addressParam);
    console.log('* fileLocation = ', fileLocationParam);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    const uploadResponse = await client?.uploadFile(
      bucketId,
      fileKey.toHex(),
      await fileManager.getFileBlob(),
      address,
      fileLocation,
    );

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ mspService.ts:68 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* uploadResponse = ');
    console.log(uploadResponse);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    return uploadResponse;
  } catch (error) {
    console.error('Upload file failed', error);
    throw error;
  }
}

async function getBucket(client: MspClient, bucketId: string): Promise<Bucket> {
  const bucket = await client.getBucket(bucketId);
  return bucket;
}

async function getNonce(client: MspClient, address: string, chainId: number) {
  return client.getNonce(address, chainId);
}

async function verifySignature(
  client: MspClient,
  message: string,
  signature: string,
) {
  const token = await client.verify(message, signature);

  return token;
}

// async function createMockClient(): Promise<MspClient> {
//   await initWasm();

//   const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:8080';
//   const client = await MspClient.connect({ baseUrl });

//   const chainId = Number(process.env.CHAIN_ID || '1');
//   const TEST_PK =
//     '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80';
//   const wallet = LocalWallet.fromPrivateKey(TEST_PK);
//   const address = await wallet.getAddress();

//   const { message } = await client.getNonce(address, chainId);
//   const signature = await wallet.signMessage(message);
//   const verified = await client.verify(message, signature);
//   client.setToken(verified.token);

//   return client;
// }

export const mspService = {
  createClient,
  getHealth,
  // createMockClient,
  getBucketList,
  getFileList,
  getBucket,
  uploadFile,
  getNonce,
  verifySignature,
} as const;
