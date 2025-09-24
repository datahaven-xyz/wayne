'use client';

import { useMemo } from 'react';
import { useApi } from '@/hooks/substrate/useApi';
import { useApiCall } from '@/hooks/substrate/useApiCall';
import { useWallet } from '@/hooks/wallet/useWallet';

interface SystemAccountTransform {
  total: bigint;
  free: bigint;
  availableForStaking: bigint;
  availableForVoting: bigint;
}

interface LocksTransform {
  lockedDemocracy: bigint;
}

interface Balances extends SystemAccountTransform, LocksTransform {
  reservedInStaking: bigint;
}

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
    availableForStaking: free,
    availableForVoting: free,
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

function transformReservedInStaking(
  value: PalletParachainStakingDelegator,
): bigint {
  return value.total.toBigInt();
}

export function useDhBalances(paramAddress?: string): Balances | undefined {
  const api = useApi();
  const { address } = useWallet();
  const addressToUse = paramAddress || address;

  const reservedInStaking =
    useApiCall(
      api?.query.parachainStaking?.delegatorState,
      [addressToUse],
      transformReservedInStaking,
    ) || 0n;

  const locks = useApiCall(
    api?.query?.balances?.locks,
    [addressToUse],
    transformLocks,
  );
  const accountInfo = useApiCall(
    api?.query?.system?.account,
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
      availableForStaking: accountInfo.availableForStaking - reservedInStaking,
      reservedInStaking,
    };
  }, [accountInfo, locks, reservedInStaking]);
}
