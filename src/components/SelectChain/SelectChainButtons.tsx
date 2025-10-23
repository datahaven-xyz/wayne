import { SegmentedControl } from '@mantine/core';
import { CHAIN_KEYS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { useChainConfig } from '@/hooks/useChainConfig';
import { useSetChainKey } from '@/hooks/useChainKey';

const data = CHAIN_KEYS.map((key) => ({
  label: key.toUpperCase(),
  value: key,
}));

export function SelectedChainButtons() {
  const { key } = useChainConfig();
  const setChainKey = useSetChainKey();

  return (
    <SegmentedControl
      radius={'md'}
      bg={'transparent'}
      size="lg"
      fz={1}
      value={key}
      onChange={(val) => setChainKey(val as ChainKey)}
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
