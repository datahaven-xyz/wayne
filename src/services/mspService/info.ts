import type { MspClient } from '@storagehub-sdk/msp-client';
import { mapHealth } from '@/services/mspService/mappers/health.mapper';
import { mapMspInfo } from '@/services/mspService/mappers/info.mapper';
import { mapPaymentStreams } from '@/services/mspService/mappers/paymentStreams.mapper';
import { mapValuePropositions } from '@/services/mspService/mappers/prepositions.mapper';
import { printMspError } from '@/services/mspService/mspError.utils';
import type {
  DappMspHealth,
  DappMspInfo,
  DappMspStats,
  DappPaymentStream,
  DappValuePreposition,
} from '@/services/mspService/types';
import { parsePeerIDsFromMspInfo } from '@/utils/msp';
import { mapMspStats } from './mappers/stats.mapper';

export async function getHealth(client: MspClient): Promise<DappMspHealth> {
  try {
    const resp = await client.info.getHealth();
    return mapHealth(resp);
  } catch (error) {
    printMspError(error, '❌ Get health failed');
    throw error;
  }
}

export async function getInfo(client: MspClient): Promise<DappMspInfo> {
  try {
    const info = await client.info.getInfo();

    return mapMspInfo(info);
  } catch (error) {
    printMspError(error, '❌ Get info failed');
    throw error;
  }
}

export async function getStats(client: MspClient): Promise<DappMspStats> {
  try {
    const stats = await client.info.getStats();

    return mapMspStats(stats);
  } catch (error) {
    printMspError(error, '❌ Get stats failed');
    throw error;
  }
}

export async function getPaymentStreams(
  client: MspClient,
): Promise<{ streams: DappPaymentStream[] }> {
  try {
    const result = await client.info.getPaymentStreams();
    return mapPaymentStreams(result);
  } catch (error) {
    printMspError(error, '❌ Get payment streams failed');
    throw error;
  }
}

export async function getValuePropositions(
  client: MspClient,
): Promise<DappValuePreposition[]> {
  try {
    const result = await client.info.getValuePropositions();

    return mapValuePropositions(result);
  } catch (error) {
    printMspError(error, '❌ Get propositions failed');
    throw error;
  }
}

export async function getPeerIDs(client: MspClient): Promise<string[]> {
  try {
    const result = await getInfo(client);

    return parsePeerIDsFromMspInfo(result);
  } catch (error) {
    printMspError(error, '❌ Get peer IDs failed');
    throw error;
  }
}
