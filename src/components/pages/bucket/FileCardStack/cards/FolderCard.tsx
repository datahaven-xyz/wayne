import { Card, Group, Stack, Text } from '@mantine/core';
import { IconFolder } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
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
      style={{ textAlign: 'left', wordBreak: 'break-all', cursor: 'pointer' }}
      aria-label={`Open ${folder.name}`}
      data-index={index}
      w="100%"
    >
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="sm" wrap="nowrap" align="center">
          <IconFolder
            size={ICON_SIZE_TABLE ?? 20}
            stroke={1.5}
            color="var(--mantine-primary-color-9)"
          />
          <Stack gap={2} miw={0}>
            <Text fw={600} lineClamp={1}>
              {folder.name}
            </Text>
          </Stack>
        </Group>
      </Group>
    </Card>
  );
}
