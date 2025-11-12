import { Card, Group, Text } from '@mantine/core';
import { IconFolderExclamation } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { VirtualFolderInfoIcon } from '@/components/pages/bucket/VirtualFolderInfoIcon';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types';

type Props = {
  vfolder: DappFilesAndVirtualFolders;
  index: number;
};

export function VirtualFolderCard({ vfolder, index }: Props): JSX.Element {
  const router = useRouter();
  const pathName = usePathname();

  const handleClick = () => router.push(`${pathName}/${vfolder.name}`);

  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      onClick={handleClick}
      style={{ textAlign: 'left', wordBreak: 'break-all', cursor: 'pointer' }}
      aria-label={`Open ${vfolder.name}`}
      data-index={index}
      w="100%"
    >
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="sm" wrap="nowrap" align="center">
          <IconFolderExclamation
            size={ICON_SIZE_TABLE ?? 20}
            stroke={1.5}
            color="var(--mantine-color-dhBlue-6)"
          />
          <Text fw={600} lineClamp={1}>
            {vfolder.name}
          </Text>
          <Group gap="xs" wrap="wrap" align="center">
            <VirtualFolderInfoIcon />
          </Group>
        </Group>
      </Group>
    </Card>
  );
}
