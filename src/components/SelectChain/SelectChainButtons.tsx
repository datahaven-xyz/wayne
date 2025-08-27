import { SegmentedControl } from '@mantine/core';
import { ChainKey } from '@/config/config.constants';
import { useSelectedChain, useSetChain } from '@/state/chain/chain.hooks';

export function SelectedChainButtons() {
  const selectedChain = useSelectedChain();
  const setChain = useSetChain();

  return (
    <SegmentedControl
      radius={'md'}
      withItemsBorders={true}
      size="lg"
      fz={1}
      value={selectedChain}
      onChange={(val) => setChain(val as ChainKey)}
      data={[
        { label: ChainKey.MAINNET.toUpperCase(), value: ChainKey.MAINNET },
        { label: ChainKey.TESTNET.toUpperCase(), value: ChainKey.TESTNET },
      ]}
    />
  );
}
