import { Group, Table, Text } from '@mantine/core';
import { IconFolder, IconFolderExclamation } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { openFileInfoModal } from '@/components/modals/FileInfoModal';
import { FileRowActionIcon } from '@/components/pages/bucket/FileRowActionIcon';
import { VirtualFolderInfoIcon } from '@/components/pages/bucket/VirtualFolderInfoIcon';
import {
  type DappFile,
  type DappFilesAndVirtualFolders,
  isFolder,
  isVirtualFolder,
} from '@/services/mspService/types';

import { ellipsis } from '@/utils/address';
import { getIconForMimeType } from '@/utils/fileIcons';

type Props = {
  file: DappFilesAndVirtualFolders;
  index: number;
  bucketId: string;
};

const getIcon = (file: DappFilesAndVirtualFolders) => {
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

  const Icon = getIconForMimeType(file as DappFile);
  return <Icon size={25} stroke={1.5} />;
};

export const FileTableRow = ({ file, index, bucketId }: Props): JSX.Element => {
  const icon = getIcon(file);
  const router = useRouter();
  const pathName = usePathname();
  const isSomeFolder = isFolder(file) || isVirtualFolder(file);

  const handleClick = (_e: React.MouseEvent<HTMLTableRowElement>) => {
    if (isSomeFolder) {
      router.push(`${pathName}/${file.name}`);
      return;
    }
    openFileInfoModal(bucketId, file as DappFile);
  };

  return (
    <Table.Tr
      key={file.name + index}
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
      <Table.Td>{isSomeFolder ? '' : (file as DappFile).sizeBytes}</Table.Td>
      {/* <Table.Td>{new Date().getDate()}</Table.Td> */}
      <Table.Td>
        <Text>
          {isSomeFolder ? '' : ellipsis((file as DappFile).fileKey, 7, 7)}
        </Text>
      </Table.Td>
      <Table.Td>
        {isSomeFolder ? null : <FileRowActionIcon file={file as DappFile} />}
      </Table.Td>
    </Table.Tr>
  );
};
