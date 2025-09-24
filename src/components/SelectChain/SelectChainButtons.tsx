import { SegmentedControl } from '@mantine/core';
import { CHAIN_LIST } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { useSelectedChainKey, useSetChainKey } from '@/state/chain/chain.hooks';

const data = CHAIN_LIST.map((chain) => ({
  label: chain.key.toUpperCase(),
  value: chain.key,
}));

export function SelectedChainButtons() {
  const selectedChain = useSelectedChainKey();
  const setChain = useSetChainKey();

  return (
    <SegmentedControl
      radius={'md'}
      bg={'transparent'}
      size="lg"
      fz={1}
      value={selectedChain}
      onChange={(val) => setChain(val as ChainKey)}
      data={data}
      styles={{
        indicator: {
          background: 'var(--mantine-color-body)',
        },
        innerLabel: {
          fontSize: 14,
        },
      }}
    />
  );
}
