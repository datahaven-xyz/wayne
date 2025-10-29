import type { MspClient, UserInfo } from '@storagehub-sdk/msp-client';
import type { WalletClient } from 'viem';
import { mapSIWE } from '@/services/mspService/mappers/auth.mapper';
import { printMspError } from '@/services/mspService/mspError.utils';
import type { DappMspSIWEResult } from '@/services/mspService/types';

export async function SIWE(
  client: MspClient,
  walletClient: WalletClient,
): Promise<DappMspSIWEResult> {
  try {
    const session = await client.auth.SIWE(walletClient);
    console.log('SIWE session = ', session);
    return mapSIWE(session);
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
