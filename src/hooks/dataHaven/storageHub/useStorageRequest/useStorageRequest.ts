import type { FileWithPath } from '@mantine/dropzone';
import { ReplicationLevel } from '@storagehub-sdk/core';
import { useMutation } from '@tanstack/react-query';
import type { Address } from 'viem';
import { useWaitForTxAndConfirm } from '@/hooks/chain/EVM/useWaitForTxAndConfirm';
import { useFileManager } from '@/hooks/dataHaven/storageHub/useFileManager';
import { useStorageHubClient } from '@/hooks/dataHaven/storageHub/useStorageHubClient';
import { useChainConfig } from '@/hooks/useChainConfig';
import { storageHubService } from '@/services/storageHubService';

type Props = {
  onSuccess?: () => void;
  pathToUpload?: string;
  bucketId: Address;
  fileWithPath: FileWithPath | undefined;
};

export function useStorageRequest({
  onSuccess,
  pathToUpload: path,
  bucketId,
  fileWithPath,
}: Props) {
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { fingerprint, fileSize } = useFileManager({
    file: fileWithPath,
  });

  const {
    data: hash,
    mutate,
    isPending,
    error,
    isSuccess,
    isError,
  } = useMutation({
    mutationFn: async () => {
      if (!client) throw new Error('MSP client not ready');
      if (!fingerprint) throw new Error('Fingerprint not found');

      return await storageHubService.issueStorageRequest({
        client,
        mspId: chain.mspId,
        bucketId,
        fileLocation: path ?? '',
        fingerprint: fingerprint.toHex(),
        fileSize,
        peerIds: chain.peerIds,
        replicationLevel: ReplicationLevel.Basic,
        replicas: 0, // Used only when ReplicationLevel = Custom
      });
    },
  });

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ useStorageRequest.ts:56 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* isPending = ');
  console.log(isPending);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const receipt = useWaitForTxAndConfirm({
    hash,
    onSuccess: onSuccess,
    onError: (message) => {
      console.log('Transaction failed', message);
    },
  });

  return {
    hash,
    createStorageRequest: mutate,
    // isLoading: isPending || isLoading, // receipt.isPending is always true
    error,
    isSuccess: receipt.isSuccess && isSuccess,
    isError: receipt.isError || isError,
    receipt,
  };
}
