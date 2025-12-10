'use client';

import type { FileOperation } from '@storagehub-sdk/core';
import { useMemo } from 'react';
import { hexToBytes } from 'viem';
import { format0xPrefixId } from '@/utils/bucketId';

interface PreparedIntentionReady {
  status: 'ready';
  formattedFileKey: `0x${string}`;
  serializedIntention: Uint8Array;
}

interface PreparedIntentionError {
  status: 'invalid';
  error: Error;
}

type PreparedIntention = PreparedIntentionReady | PreparedIntentionError;

export function normalizeError(error: unknown, fallback: string) {
  return error instanceof Error ? error : new Error(fallback);
}

function prepareIntention(
  fileKey: string | undefined,
  operation: FileOperation,
): PreparedIntention {
  if (!fileKey) {
    return {
      status: 'invalid',
      error: new Error('File key is required to sign the intention'),
    };
  }

  try {
    const formattedFileKey = format0xPrefixId(fileKey) as `0x${string}`;
    const fileKeyBytes = hexToBytes(formattedFileKey);

    if (fileKeyBytes.length !== 32) {
      return {
        status: 'invalid',
        error: new Error(
          `Invalid file key length: expected 32 bytes, received ${fileKeyBytes.length}`,
        ),
      };
    }

    return {
      status: 'ready',
      formattedFileKey,
      serializedIntention: new Uint8Array([...fileKeyBytes, operation]),
    };
  } catch (error) {
    return {
      status: 'invalid',
      error: normalizeError(error, 'Failed to prepare intention for signing'),
    };
  }
}

export function usePreparedIntention(
  fileKey: string | undefined,
  operation: FileOperation,
) {
  const preparedIntention = useMemo(
    () => prepareIntention(fileKey, operation),
    [fileKey, operation],
  );

  const validationError =
    preparedIntention.status === 'invalid' ? preparedIntention.error : null;

  return { preparedIntention, validationError };
}
