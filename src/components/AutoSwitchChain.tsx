import type { ReactNode } from 'react';
import { useAutoSwitchChain } from '@/hooks/chain/EVM/useSwitchChain';
import { useChainConfig } from '@/hooks/useChainConfig';

export function AutoSwitchChain({ children }: { children: ReactNode }) {
  const config = useChainConfig();

  useAutoSwitchChain(config.id);

  return children;
}
