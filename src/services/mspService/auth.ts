import type {
  MspClient,
  NonceResponse,
  Session,
  UserInfo,
} from '@storagehub-sdk/msp-client';
import type { WalletClient } from 'viem';
import { printMspError } from '@/services/mspService/mspError.utils';
import { isWindowDefined } from '@/utils/window';

export async function SIWE(
  client: MspClient,
  walletClient: WalletClient,
  domain: string,
  uri: string,
): Promise<Session> {
  try {
    const session = await client.auth.SIWE(walletClient, domain, uri);

    return session;
  } catch (error) {
    printMspError(error, '❌ SIWE failed');
    throw error;
  }
}

export async function getNonce(
  client: MspClient,
  address: string,
  chainId: number,
  domain: string,
  uri: string,
): Promise<NonceResponse> {
  try {
    const nonce = await client.auth.getNonce(address, chainId, domain, uri);
    console.log('✅ getNonce success nonce = ', nonce);

    return nonce;
  } catch (error) {
    printMspError(error, '❌ Get nonce failed');
    throw error;
  }
}

export async function verify(
  client: MspClient,
  message: string,
  signature: string,
): Promise<Session> {
  try {
    const session = await client.auth.verify(message, signature);

    return session;
  } catch (error) {
    printMspError(error, '❌ Verify failed');
    throw error;
  }
}

export async function getProfile(client: MspClient): Promise<UserInfo> {
  try {
    const useInfo = await client.auth.getProfile();
    isWindowDefined() && console.log('🔄 getProfile useInfo = ', useInfo);

    return useInfo;
  } catch (error) {
    printMspError(error, '❌ Get profile failed');
    throw error;
  }
}
