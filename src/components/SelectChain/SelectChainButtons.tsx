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
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ SelectChainButtons.tsx:38 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* key = ');
    console.log(key);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ SelectChainButtons.tsx:20 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* pathname = ');
    console.log(pathname);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ SelectChainButtons.tsx:28 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* router = ');
    console.log(router);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    setChainKey(key);
    // router.replace(getChangeMoonChainPath(pathname ?? '', chain.key));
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
