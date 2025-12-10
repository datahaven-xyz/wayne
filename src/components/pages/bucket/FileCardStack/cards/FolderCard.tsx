import { Card, Group, Stack } from '@mantine/core';
import { IconFolder } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { TruncatedText } from '@/components/TruncatedText';
import type { DappFilesAndVirtualFolders } from '@/services/mspService/types';

type Props = {
  folder: DappFilesAndVirtualFolders;
  index: number;
};

export function FolderCard({ folder, index }: Props): JSX.Element {
  const router = useRouter();
  const pathName = usePathname();

  const handleClick = () => router.push(`${pathName}/${folder.name}`);

  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      onClick={handleClick}
      style={{ textAlign: 'left', cursor: 'pointer' }}
      aria-label={`Open ${folder.name}`}
      data-index={index}
      w="100%"
    >
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="sm" wrap="nowrap" align="center" style={{ minWidth: 0 }}>
          <IconFolder
            size={ICON_SIZE_TABLE ?? 20}
            stroke={1.5}
            color="var(--mantine-primary-color-9)"
          />
          <Stack gap={2} miw={0}>
            <TruncatedText
              text={folder.name}
              textProps={{ fw: 600 }}
              tooltipProps={{ withArrow: true }}
            />
          </Stack>
        </Group>
      </Group>
    </Card>
  );
}
