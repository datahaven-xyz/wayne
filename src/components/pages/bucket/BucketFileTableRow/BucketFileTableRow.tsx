import { Group, Table, Text } from '@mantine/core';
import { IconFolder, IconFolderExclamation } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import { VirtualFolderInfoIcon } from '@/components/pages/bucket/VirtualFolderInfoIcon';
import { isVirtualFolder } from '@/hooks/dataHaven/useFileAndVirtualFolders';
import {
  type DappFileOrFolder,
  isFolder,
} from '@/services/mspService/files.mapper';
import { ellipsis } from '@/utils/address';
import { getIconForMimeType } from '@/utils/fileIcons';

type Props = {
  file: DappFileOrFolder;
  index: number;
};

const getIcon = (file: DappFileOrFolder) => {
  if (isFolder(file)) {
    return (
      <IconFolder
        size={25}
        stroke={1.5}
        color="var(--mantine-primary-color-9)"
      />
    );
  }

  if (isVirtualFolder(file)) {
    return (
      <IconFolderExclamation
        size={25}
        stroke={1.5}
        color="var(--mantine-color-dhBlue-6)"
      />
    );
  }

  const Icon = getIconForMimeType(file);
  return <Icon size={25} stroke={1.5} />;
};

export const BucketFileTableRow = ({ file, index }: Props): JSX.Element => {
  const icon = getIcon(file);
  const router = useRouter();
  const pathName = usePathname();
  const isSomeFolder = isFolder(file) || isVirtualFolder(file);

  const handleClick = (_e: React.MouseEvent<HTMLTableRowElement>) => {
    if (isSomeFolder) {
      router.push(`${pathName}/${file.name}`);
      return;
    }
    openFileInfoModal(file);
  };

  return (
    <Table.Tr
      key={file.name}
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      role={'button'}
    >
      <Table.Td>{index + 1}</Table.Td>
      <Table.Td>
        <Group>
          {icon}
          <Text fw={500}>{file.name}</Text>
          {isVirtualFolder(file) && <VirtualFolderInfoIcon />}
        </Group>
      </Table.Td>
      <Table.Td>{isSomeFolder ? '' : file.sizeBytes}</Table.Td>
      {/* <Table.Td>{new Date().getDate()}</Table.Td> */}
      <Table.Td>
        <Text>{isSomeFolder ? '' : ellipsis(file.fileKey, 7, 7)}</Text>
      </Table.Td>
      <Table.Td>
        {isSomeFolder ? null : <FileRowActionIcon file={file} />}
      </Table.Td>
    </Table.Tr>
  );
};
