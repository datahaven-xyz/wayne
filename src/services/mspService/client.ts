import { MspClient, type SessionProvider } from '@storagehub-sdk/msp-client';
import { printMspError } from '@/services/mspService/mspError.utils';

export async function createClient(
  baseUrl: string,
  sessionProvider: SessionProvider | undefined = async () => undefined,
): Promise<MspClient> {
  try {
    const client = await MspClient.connect({ baseUrl }, sessionProvider);
    return client;
  } catch (error) {
    printMspError(error, '❌ Create client failed');
    throw error;
  }
}
