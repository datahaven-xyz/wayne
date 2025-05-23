import { VaultRowActionIcon } from '@/components/pages/vaults/VaultRowActionIcon';
import type { Vault } from '@/components/pages/vaults/vaults.types';
import { formatDate } from '@/utils/date/date';
import { Group, Table } from '@mantine/core';
import { IconPackage } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import type { JSX } from 'react';

type Props = {
  vault: Vault;
  index: number;
};

export const VaultsRow = ({ vault, index }: Props): JSX.Element => {
  const router = useRouter();

  return (
    <Table.Tr
      key={vault.name}
      style={{ cursor: 'pointer' }}
      role={'button'}
      tabIndex={0}
      onClick={() => {
        router.push(`/vaults/${vault.id}`);
      }}
    >
      <Table.Td>{index + 1}</Table.Td>
      <Table.Td>
        <Group>
          <IconPackage size={20} />
          {vault.name}
        </Group>
      </Table.Td>
      <Table.Td>{formatDate(vault.modifiedAt)}</Table.Td>
      <Table.Td>
        <VaultRowActionIcon vault={vault} />
      </Table.Td>
    </Table.Tr>
  );
};
