import { SegmentedControl } from '@mantine/core';
import { usePathname, useRouter } from 'next/navigation';
import { CHAIN_KEYS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { useChainKeyStorage } from '@/hooks/useChainKeyStorage';
import { useChainKeyParam } from '@/hooks/useChainParam';

const data = CHAIN_KEYS.map((key) => ({
  label: key.toUpperCase(),
  value: key,
}));

export function SelectedChainButtons() {
  const chainKey = useChainKeyParam();
  const { setChainKey } = useChainKeyStorage();
  const pathname = usePathname();
  const router = useRouter();

  const changeNetwork = (key: ChainKey) => {
    setChainKey(key);
    router.replace(getChangeMoonChainPath(pathname ?? '', chain.key));
  };

  return (
    <SegmentedControl
      radius={'md'}
      bg={'transparent'}
      size="lg"
      fz={1}
      value={chainKey}
      onChange={(val) => changeNetwork(val as ChainKey)}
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
