import { Box, Group, Table } from '@mantine/core';
import { IconPackage } from '@tabler/icons-react';
import Link from 'next/link';
import type { JSX } from 'react';
import { VaultRowActionIcon } from '@/components/pages/vaults/VaultRowActionIcon';
import type { Vault } from '@/components/pages/vaults/vaults.types';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';
import { formatDate } from '@/utils/date/date';

type Props = {
  vault: Vault;
  index: number;
};

export const VaultsRow = ({ vault, index }: Props): JSX.Element => {
  const chainKey = useSelectedChainKey();
  const vaultPath = `/${chainKey}/vaults/${vault.id}`;

  return (
    <Table.Tr key={vault.name}>
      <Table.Td>
        <Link href={vaultPath} className="block p-2">
          {index + 1}
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={vaultPath} className="flex gap-2 items-center p-2">
          <Group>
            <IconPackage />
            {vault.name}
          </Group>
        </Link>
      </Table.Td>
      <Table.Td>
        <Link href={vaultPath} className="block p-2">
          <Box>{formatDate(vault.modifiedAt)}</Box>
        </Link>
      </Table.Td>
      <Table.Td>
        <VaultRowActionIcon vault={vault} />
      </Table.Td>
    </Table.Tr>
  );
};
