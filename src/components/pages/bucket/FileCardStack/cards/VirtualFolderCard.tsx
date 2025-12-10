import { Card, Group } from '@mantine/core';
import { IconFolderExclamation } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { VirtualFolderInfoIcon } from '@/components/pages/bucket/VirtualFolderInfoIcon';
import { TruncatedText } from '@/components/TruncatedText';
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
      style={{ textAlign: 'left', cursor: 'pointer' }}
      aria-label={`Open ${vfolder.name}`}
      data-index={index}
      w="100%"
    >
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="sm" wrap="nowrap" align="center" style={{ minWidth: 0 }}>
          <IconFolderExclamation
            size={ICON_SIZE_TABLE ?? 20}
            stroke={1.5}
            color="var(--mantine-color-dhBlue-6)"
          />
          <TruncatedText
            text={vfolder.name}
            textProps={{ fw: 600 }}
            tooltipProps={{ withArrow: true }}
          />
          <Group gap="xs" wrap="wrap" align="center">
            <VirtualFolderInfoIcon />
          </Group>
        </Group>
      </Group>
    </Card>
  );
}
