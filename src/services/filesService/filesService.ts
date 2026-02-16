import type { HexString } from '@polkadot/util/types';
import { FileManager } from '@storagehub-sdk/core';
import type { Address } from 'viem';
import { createBucketIdH256, createOwner } from '@/utils/polkadotTypes';

export async function computeFingerprint(file: File): Promise<HexString> {
  const fileManager = createFileManager(file);

  const fingerprint = await fileManager.getFingerprint();
  const hex = fingerprint?.toHex();

  if (!hex) {
    throw new Error('Failed to get fingerprint hex');
  }

  return hex;
}

export interface ComputeFileKeyParams {
  file: File;
  address: Address;
  bucketId: string;
  fileLocation: string;
}

export async function computeFileKey({
  file,
  address,
  bucketId,
  fileLocation,
}: ComputeFileKeyParams): Promise<HexString> {
  const fileManager = createFileManager(file);
  const fileKey = await fileManager.computeFileKey(
    createOwner(address),
    createBucketIdH256(bucketId),
    fileLocation,
  );

  if (!fileKey) {
    throw new Error(
      `Failed to get file key for address: ${address} file: ${file.name} location: ${fileLocation} bucket: ${bucketId}`,
    );
  }

  return fileKey.toHex();
}

function createFileManager(file: File): FileManager {
  return new FileManager({
    size: file.size,
    stream: () => file.stream(),
  });
}
