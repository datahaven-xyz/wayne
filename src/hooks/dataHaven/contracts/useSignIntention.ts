'use client';

import type { FileOperation } from '@storagehub-sdk/core';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { hexToBytes } from 'viem';
import { useSignMessage } from 'wagmi';
import { format0xPrefixId } from '@/utils/bucketId';

interface UseSignIntentionParams {
  fileKey?: string;
  operation: FileOperation;
  enabled?: boolean;
  onError?: (error: Error) => void;
}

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

export function useSignIntention({
  fileKey,
  operation,
  enabled = true,
  onError,
}: UseSignIntentionParams) {
  const [localError, setLocalError] = useState<Error | null>(null);
  const {
    signMessage,
    data: signature,
    isPending: isSigning,
    error: signMessageError,
    reset: resetSignMessage,
  } = useSignMessage({
    mutation: {
      onError: (signMessageMutationError) => {
        const error =
          signMessageMutationError instanceof Error
            ? signMessageMutationError
            : new Error('Failed to sign intention');

        setLocalError(error);
        onError?.(error);
      },
      onSuccess: () => {
        setLocalError(null);
      },
    },
  });

  const preparedIntention = useMemo<PreparedIntention>(() => {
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
    } catch (formatError) {
      const error =
        formatError instanceof Error
          ? formatError
          : new Error('Failed to prepare intention for signing');

      return { status: 'invalid', error };
    }
  }, [fileKey, operation]);

  const reset = useCallback(() => {
    setLocalError(null);
    resetSignMessage();
  }, [resetSignMessage]);

  useEffect(() => {
    reset();
  }, [reset]);

  const signIntention = useCallback(() => {
    if (!enabled) {
      const error = new Error('Signing is not enabled');
      setLocalError(error);
      onError?.(error);
      return;
    }

    if (preparedIntention.status !== 'ready') {
      const error = preparedIntention.error;
      setLocalError(error);
      onError?.(error);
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

  const validationError =
    preparedIntention.status === 'invalid' ? preparedIntention.error : null;

  const error = useMemo(
    () => localError ?? signMessageError ?? validationError ?? null,
    [localError, signMessageError, validationError],
  );

  return {
    signIntention,
    signedIntention: signedData?.signedIntention,
    signature: signedData?.signature,
    isSigning,
    error,
    reset,
  };
}
