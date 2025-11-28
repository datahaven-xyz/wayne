import {
  Combobox,
  Group,
  InputBase,
  Skeleton,
  Text,
  useCombobox,
} from '@mantine/core';
import { useMemo } from 'react';
import { Address } from '@/components/Address/Address';
import { Badge } from '@/components/Badge';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import type { ProxyType } from '@/hooks/chain/substrate/proxy/proxy.constants';
import { useProxiedAccounts } from '@/hooks/chain/substrate/proxy/useProxiedAccounts';
import { useProxiedAddress } from '@/state/proxiedAddress';

interface Props {
  proxyTypes?: ProxyType[];
  size?: string;
  onChange?: (proxyAddress: string) => void;
  allowSelf?: boolean;
}

export function ProxySelectorDropdown({
  proxyTypes,
  size = 'md',
  allowSelf = true,
  onChange,
  ...other
}: Props) {
  const { proxiedAddress, setProxiedAddress } = useProxiedAddress();
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ ProxySelectorDropdown.tsx:36 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* proxiedAddress = ');
  console.log(proxiedAddress);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const { address } = useWallet();
  const { accounts, isLoading } = useProxiedAccounts(address, proxyTypes);

  const isDisabled = !accounts?.length;
  const noProxies = !isLoading && !accounts?.length;

  const options = useMemo(
    () =>
      accounts?.map(({ address, proxyType }) => (
        <Combobox.Option value={address} key={address}>
          <Group>
            <Address address={address} truncate />
            <Text size={'sm'} mr={0}>
              type:
            </Text>
            <Text size={'sm'} fw={'bold'} c={'var(--mantine-color-action)'}>
              {String(proxyType)}
            </Text>
          </Group>
        </Combobox.Option>
      )),
    [accounts],
  );

  const selfOption = useMemo(() => {
    if (!allowSelf || !address) {
      return;
    }

    return (
      <Combobox.Option value={address} key={address}>
        <Group>
          <Address address={address} truncate />
          <Badge variant="green">You</Badge>
        </Group>
      </Combobox.Option>
    );
  }, [allowSelf, address]);

  return (
    <Combobox
      store={combobox}
      disabled={isDisabled}
      onOptionSubmit={(value) => {
        combobox.toggleDropdown();
        setProxiedAddress(value === address ? '' : value);
        onChange?.(value);
      }}
      {...other}
    >
      <Combobox.Target>
        <InputBase
          component={'button'}
          type={'button'}
          pointer
          size={size}
          rightSection={<Combobox.Chevron />}
          onClick={() => combobox.toggleDropdown()}
          rightSectionPointerEvents={'none'}
          disabled={noProxies}
        >
          {isLoading && <Skeleton w={120} />}
          {noProxies && <Text size={'sm'}>No Results</Text>}
          {proxiedAddress && <Address address={proxiedAddress} truncate />}
          {!proxiedAddress &&
            !isLoading &&
            !noProxies &&
            (allowSelf ? (
              <Group>
                <Address address={address ?? ''} truncate />
                <Badge variant="green">You</Badge>
              </Group>
            ) : (
              <Text size={'sm'}>Select proxied account</Text>
            ))}
        </InputBase>
      </Combobox.Target>
      <Combobox.Dropdown>
        <Combobox.Options>{options?.concat(selfOption ?? [])}</Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
}
