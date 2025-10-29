// import util from 'node:util';
// import { StorageHubClient } from '@storagehub-sdk/core';
// import { MspClient } from '@storagehub-sdk/msp-client';
// import { createPublicClient, createWalletClient, getAddress, http } from 'viem';
// import { mnemonicToAccount } from 'viem/accounts';
// import { CHAIN_CONFIGS } from '@/config/chains.config';
// import { ChainKey } from '@/config/config.constants';
// import type { ChainConfig } from '@/config/config.interfaces';
// import { transformPreposition } from '@/hooks/chain/substrate/useMspPrepositions';
// import { getPolkadotApi } from '@/utils/polkadot';

// // Stagenet chain configuration
// const STAGENET_CONFIG = CHAIN_CONFIGS.get(ChainKey.STAGENET) as ChainConfig;

// // Create viem chain for stagenet
// const viemChain = {
//   id: STAGENET_CONFIG.id,
//   name: STAGENET_CONFIG.name,
//   nativeCurrency: {
//     name: 'HAVE',
//     symbol: 'HAVE',
//     decimals: 18,
//   },
//   rpcUrls: {
//     default: { http: [STAGENET_CONFIG.http] },
//   },
// };

// // npx tsx --env-file=.env scripts/msp/createBucket.ts
// async function createBucketWithAuth() {
//   console.log('Starting createBucketWithAuth...');
//   console.log('Chain Config = ');
//   console.log(
//     util.inspect(viemChain, {
//       colors: true,
//       depth: null,
//     }),
//   );
//   console.log(`MSP URL: ${STAGENET_CONFIG.mspUrl}`);
//   try {
//     // Get seed phrase from environment
//     const seedPhrase = process.env.TEST_SEED;

//     if (!seedPhrase) {
//       throw new Error('TEST_SEED environment variable is required');
//     }

//     // Create account from seed phrase
//     // const account = privateKeyToAccount(seedPhrase as `0x${string}`);
//     const account = mnemonicToAccount(seedPhrase);

//     const rawAddress = account.address;
//     const address = getAddress(rawAddress);

//     // Create wallet client
//     const walletClient = createWalletClient({
//       account,
//       chain: viemChain,
//       transport: http(STAGENET_CONFIG.http),
//     });

//     // Create public client for reading
//     const publicClient = createPublicClient({
//       chain: viemChain,
//       transport: http(STAGENET_CONFIG.http),
//     });

//     console.log('🔗 Connected to DataHaven Stagenet');
//     console.log('👤 Account address:', address);

//     // Step 1: Authenticate with MSP
//     console.log('\n🔐 Authenticating with MSP...');

//     const mspClient = await MspClient.connect({
//       baseUrl: STAGENET_CONFIG.mspUrl,
//     });

//     // Get nonce for authentication
//     const { message } = await mspClient.getNonce(address, STAGENET_CONFIG.id);

//     console.log('📝 Signing authentication message...');

//     // Sign the message
//     const signature = await walletClient.signMessage({
//       message,
//     });

//     console.log('✅ Message signed, verifying...');

//     // Verify signature and get token
//     const authResult = await mspClient.verify(message, signature);
//     mspClient.setToken(authResult.token);

//     console.log('🎉 MSP authentication successful!');

//     // Step 2: Create StorageHub client
//     console.log('\n🏗️ Creating StorageHub client...');

//     const storageHubClient = new StorageHubClient({
//       rpcUrl: STAGENET_CONFIG.http,
//       chain: viemChain,
//       walletClient: walletClient,
//     });

//     const api = await getPolkadotApi(STAGENET_CONFIG.ws);

//     const response =
//       await api?.call.storageProvidersApi.queryValuePropositionsForMsp(
//         STAGENET_CONFIG.mspId,
//       );
//     const prepositions = transformPreposition(response);

//     console.log('mspPreposition = ', prepositions);

//     // Step 3: Create bucket
//     console.log('\n🪣 Creating bucket...');

//     const bucketName = `test-bucket-${Date.now()}`;
//     const isPrivate = false; // Set to true for private bucket
//     const valuePropId = prepositions?.data?.[0]?.id as `0x${string}`;

//     console.log('📋 Bucket details:', {
//       name: bucketName,
//       isPrivate,
//       mspId: STAGENET_CONFIG.mspId,
//       valuePropId,
//     });

//     const txHash = await storageHubClient.createBucket(
//       STAGENET_CONFIG.mspId,
//       bucketName,
//       isPrivate,
//       valuePropId,
//     );

//     console.log('⏳ Transaction submitted:', txHash);

//     // Wait for transaction confirmation
//     console.log('⏳ Waiting for transaction confirmation...');

//     const receipt = await publicClient.waitForTransactionReceipt({
//       hash: txHash as `0x${string}`,
//     });

//     if (receipt.status === 'success') {
//       console.log('🎉 Bucket created successfully!');
//       console.log('📊 Transaction receipt:', {
//         blockNumber: receipt.blockNumber,
//         gasUsed: receipt.gasUsed,
//         status: receipt.status,
//       });
//     } else {
//       console.error('❌ Transaction failed');
//     }

//     // Step 4: Verify bucket creation by listing buckets
//     console.log('\n📋 Verifying bucket creation...');

//     const buckets = await mspClient.listBuckets();
//     const createdBucket = buckets.find((bucket) => bucket.name === bucketName);

//     if (createdBucket) {
//       console.log('✅ Bucket created successfully!');
//       console.log('📊 Bucket details:', createdBucket);
//     } else {
//       console.log('⚠️ Bucket not found in list (may take time to sync)');
//     }
//   } catch (error) {
//     console.error('❌ Error creating bucket:', error);
//     process.exit(1);
//   }
// }

// createBucketWithAuth()
//   .then(() => {
//     console.log('✨ Script completed successfully!');
//     process.exit(0);
//   })
//   .catch((error) => {
//     console.error('\n💥 Script failed:', error);
//     process.exit(1);
//   });
