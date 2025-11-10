import { Group, Table, Text } from '@mantine/core';
import { IconFolder } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types';

type Props = {
  folder: DappFilesAndVirtualFolders;
  index: number;
};

export function FolderRow({ folder, index }: Props): JSX.Element {
  const router = useRouter();
  const pathName = usePathname();

  const handleClick = (_e: React.MouseEvent<HTMLTableRowElement>) => {
    router.push(`${pathName}/${folder.name}`);
  };

  return (
    <Table.Tr
      key={folder.name + index}
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      role="button"
    >
      <Table.Td>{index + 1}</Table.Td>

      <Table.Td>
        <Group>
          <IconFolder
            size={ICON_SIZE_TABLE}
            stroke={1.5}
            color="var(--mantine-primary-color-9)"
          />
          <Text fw={500}>{folder.name}</Text>
        </Group>
      </Table.Td>

      <Table.Td>{''}</Table.Td>
      <Table.Td>{''}</Table.Td>
      <Table.Td>
        <Text>{''}</Text>
      </Table.Td>
      <Table.Td>{null}</Table.Td>
    </Table.Tr>
  );
}
