'use client';

import type { FileOperation } from '@storagehub-sdk/core';
import { useCallback, useMemo } from 'react';
import { useSignMessage } from 'wagmi';
import { normalizeError, usePreparedIntention } from './usePreparedIntention';

interface UseSignIntentionParams {
  fileKey?: string;
  operation: FileOperation;
  enabled?: boolean;
  onError?: (error: Error) => void;
}

export function useSignIntention({
  fileKey,
  operation,
  enabled = true,
  onError,
}: UseSignIntentionParams) {
  const {
    isError,
    error: signMessageError,
    signMessage,
    data: signature,
    isPending: isSigning,
    reset: resetSignMessage,
  } = useSignMessage({
    mutation: {
      onError: (error) => {
        onError?.(normalizeError(error, 'Failed to sign intention'));
      },
    },
  });

  const { preparedIntention, validationError } = usePreparedIntention(
    fileKey,
    operation,
  );

  const signIntention = useCallback(() => {
    if (!enabled) {
      onError?.(new Error('Signing is not enabled'));
      return;
    }

    if (preparedIntention.status !== 'ready') {
      onError?.(preparedIntention.error);
      return;
    }

    signMessage({
      message: { raw: preparedIntention.serializedIntention },
    });
  }, [enabled, onError, preparedIntention, signMessage]);

  const signedData = useMemo(() => {
    if (!signature || preparedIntention.status !== 'ready') {
      return undefined;
    }

    return {
      signedIntention: [preparedIntention.formattedFileKey, operation] as const,
      signature: signature as `0x${string}`,
    };
  }, [operation, preparedIntention, signature]);

  const error = signMessageError ?? validationError ?? null;

  return {
    signIntention,
    reset: resetSignMessage,
    signedIntention: signedData?.signedIntention,
    signature: signedData?.signature,
    isSigning,
    isError,
    error,
  };
}
