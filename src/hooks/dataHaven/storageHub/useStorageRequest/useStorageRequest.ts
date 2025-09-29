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
  pathToUpload,
  bucketId,
  fileWithPath,
}: Props) {
  const client = useStorageHubClient();
  const chain = useChainConfig();
  const { fingerprint, fileSize, name } = useFileManager({
    file: fileWithPath,
  });

  const finalPathToUpload = pathToUpload ?? name;

  const isDisabled = !client || !fingerprint || !finalPathToUpload || !bucketId;

  console.log('isDisabled', isDisabled);
  // console.log('client', client);
  console.log('fingerprint', fingerprint);
  console.log('finalPathToUpload', finalPathToUpload);
  console.log('bucketId', bucketId);
  console.log('fileWithPath', fileWithPath);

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
      if (!finalPathToUpload) throw new Error('Path to upload not found');

      console.log('useStorageRequest', {
        finalPathToUpload,
        bucketId,
        fingerprint,
        fileSize,
      });
      console.log('chain', chain);
      console.log('client', client);
      console.log('fingerprint', fingerprint);
      console.log('fileSize', fileSize);
      console.log('path', pathToUpload);
      console.log('bucketId', bucketId);
      console.log('peerIds', chain.peerIds);

      return await storageHubService.issueStorageRequest({
        client,
        mspId: chain.mspId,
        bucketId,
        fileLocation: finalPathToUpload,
        fingerprint: fingerprint.toHex(),
        fileSize,
        peerIds: chain.peerIds,
        replicationLevel: ReplicationLevel.Basic,
        replicas: 0, // Used only when ReplicationLevel = Custom
      });
    },
  });

  const { receipt, isLoading } = useWaitForTxAndConfirm({
    hash,
    onSuccess: onSuccess,
    onError: (message) => {
      console.log('Transaction failed', message);
    },
  });

  return {
    hash,
    createStorageRequest: mutate,
    isLoading: isPending || isLoading,
    error,
    isSuccess: receipt.isSuccess && isSuccess,
    isError: receipt.isError || isError,
    isDisabled,
    receipt,
  };
}
