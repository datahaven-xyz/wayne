import { Group, Table } from '@mantine/core';
import { IconFolder } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { TruncatedText } from '@/components/TruncatedText';
import type { DappFolder } from '@/services/mspService/types';

type Props = {
  folder: DappFolder;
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
      <Table.Td>
        <Group gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
          <IconFolder
            size={ICON_SIZE_TABLE}
            stroke={1.5}
            color="var(--mantine-primary-color-9)"
          />
          <TruncatedText
            text={folder.name}
            textProps={{ fw: 700 }}
            tooltipProps={{ withArrow: true }}
          />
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
