import { Group, Table } from '@mantine/core';
import { IconFolderExclamation } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { VirtualFolderInfoIcon } from '@/components/pages/bucket/VirtualFolderInfoIcon';
import { TruncatedText } from '@/components/TruncatedText';
import type { DappVirtualFolder } from '@/services/mspService/types';

type Props = {
  vfolder: DappVirtualFolder;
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
      <Table.Td>
        <Group gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
          <IconFolderExclamation
            size={ICON_SIZE_TABLE}
            stroke={1.5}
            color="var(--mantine-color-dhBlue-6)"
          />
          <TruncatedText
            text={vfolder.name}
            textProps={{ fw: 700 }}
            tooltipProps={{ withArrow: true }}
          />
          <VirtualFolderInfoIcon />
        </Group>
      </Table.Td>

      <Table.Td>
        <Text>{''}</Text>
      </Table.Td>
      <Table.Td>{''}</Table.Td>
      <Table.Td>{''}</Table.Td>
      <Table.Td>{''}</Table.Td>
      <Table.Td>{null}</Table.Td>
    </Table.Tr>
  );
}
