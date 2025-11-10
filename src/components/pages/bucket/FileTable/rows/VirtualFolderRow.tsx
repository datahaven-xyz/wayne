import { Group, Table, Text } from '@mantine/core';
import { IconFolderExclamation } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { VirtualFolderInfoIcon } from '@/components/pages/bucket/VirtualFolderInfoIcon';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types'; // concrete virtual folder type if available

type Props = {
  vfolder: DappFilesAndVirtualFolders;
  index: number;
};

export function VirtualFolderRow({ vfolder, index }: Props): JSX.Element {
  const router = useRouter();
  const pathName = usePathname();

  const handleClick = (_e: React.MouseEvent<HTMLTableRowElement>) => {
    router.push(`${pathName}/${vfolder.name}`);
  };

  return (
    <Table.Tr
      key={vfolder.name + index}
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      role="button"
    >
      <Table.Td>{index + 1}</Table.Td>

      <Table.Td>
        <Group>
          <IconFolderExclamation
            size={ICON_SIZE_TABLE}
            stroke={1.5}
            color="var(--mantine-color-dhBlue-6)"
          />
          <Text fw={500}>{vfolder.name}</Text>
          <VirtualFolderInfoIcon />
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
