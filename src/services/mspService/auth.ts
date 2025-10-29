import type { MspClient, Session, UserInfo } from '@storagehub-sdk/msp-client';
import type { WalletClient } from 'viem';
import { printMspError } from '@/services/mspService/mspError.utils';

export async function SIWE(
  client: MspClient,
  walletClient: WalletClient,
): Promise<Session> {
  try {
    const session = await client.auth.SIWE(walletClient);
    console.log('SIWE session = ', session);
    // return mapVerify(token);
    return session;
  } catch (error) {
    printMspError(error, '❌ SIWE failed');
    throw error;
  }
}
export async function getProfile(client: MspClient): Promise<UserInfo> {
  try {
    const useInfo = await client.auth.getProfile();
    console.log('getProfile useInfo = ', useInfo);

    return useInfo;
  } catch (error) {
    printMspError(error, '❌ Get profile failed');
    throw error;
  }
}
