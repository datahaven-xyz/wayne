'use client';

import type {
  FrameSystemAccountInfo,
  PalletBalancesBalanceLock,
} from '@polkadot/types/lookup';
import { useMemo } from 'react';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import { useApi } from '@/hooks/chain/substrate/useApi';
import { useApiCall } from '@/hooks/chain/substrate/useApiCall';

interface SystemAccountTransform {
  total: bigint;
  free: bigint;
}

interface LocksTransform {
  lockedDemocracy: bigint;
}

interface Balances extends SystemAccountTransform, LocksTransform {}

function transformSystemAccount(
  value?: FrameSystemAccountInfo,
): SystemAccountTransform | undefined {
  if (!value) {
    return undefined;
  }

  const free = value.data.free.toBigInt();
  const reserved = value.data.reserved.toBigInt();
  const frozen = value.data.frozen.toBigInt();

  const locked = frozen - reserved > 0n ? frozen - reserved : 0n;

  return {
    total: free + reserved,
    free: free - locked,
  };
}

function transformLocks(value: PalletBalancesBalanceLock[]): LocksTransform {
  const locks = {
    lockedDemocracy: 0n,
  };

  value.forEach((lock) => {
    if (lock.id.eq('democrac')) locks.lockedDemocracy += lock.amount.toBigInt();
    if (lock.id.eq('pyconvot')) locks.lockedDemocracy += lock.amount.toBigInt();
  });

  return locks;
}

export function useDhBalances(paramAddress?: string): Balances | undefined {
  const api = useApi();
  const { address } = useWallet();
  const addressToUse = paramAddress || address;

  const locks = useApiCall(
    api?.query.balances.locks,
    [addressToUse],
    transformLocks,
  );
  const accountInfo = useApiCall(
    api?.query.system.account,
    [addressToUse],
    transformSystemAccount,
  );

  return useMemo(() => {
    if (!accountInfo || !locks) {
      return undefined;
    }

    return {
      ...accountInfo,
      ...locks,
    };
  }, [accountInfo, locks]);
}
