import {
  Combobox,
  Group,
  InputBase,
  Loader,
  Text,
  useCombobox,
} from '@mantine/core';
import { useMounted } from '@mantine/hooks';
import { useMemo } from 'react';
import { AddressOrIdentity } from '@/components/AddressOrIdentity';
import { Badge } from '@/components/Badge';
import { useWallet } from '@/hooks/chain/EVM/useWallet';
import type { ProxyType } from '@/hooks/chain/substrate/proxy/proxy.constants';
import { useProxiedAccounts } from '@/hooks/chain/substrate/proxy/useProxiedAccounts';
import { useProxiedAddress } from '@/state/proxiedAddress';
import { isAddressEqual } from '@/utils/address';

interface Props {
  proxyTypes?: ProxyType[];
  size?: string;
  onChange?: (proxyAddress: string) => void;
  allowSelf?: boolean;
}

// ts-unused-exports:disable-next-line
export function ProxySelectorDropdown({
  proxyTypes,
  size = 'md',
  allowSelf = true,
  onChange,
  ...other
}: Props) {
  const isMounted = useMounted();
  const { proxiedAddress, setProxiedAddress } = useProxiedAddress();
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const { address } = useWallet();
  const { accounts, isLoading: isLoadingProxiedAccounts } = useProxiedAccounts(
    address,
    proxyTypes,
  );

  const isLoading = isLoadingProxiedAccounts || !isMounted;

  const isDisabled = !accounts?.length;
  const noProxies = !isLoading && !accounts?.length;

  const options = useMemo(
    () =>
      accounts?.map(({ address, proxyType }) => (
        <Combobox.Option value={address} key={address}>
          <Group>
            <AddressOrIdentity address={address} />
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
          <AddressOrIdentity address={address} />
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
        setProxiedAddress(isAddressEqual(value, address) ? '' : value);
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
          {isLoading && <Loader w={120} type="dots" />}
          {noProxies && <Text size={'sm'}>No Results</Text>}
          {proxiedAddress && <AddressOrIdentity address={proxiedAddress} />}
          {!proxiedAddress &&
            !isLoading &&
            !noProxies &&
            (allowSelf ? (
              <Group>
                <AddressOrIdentity address={address ?? ''} />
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
