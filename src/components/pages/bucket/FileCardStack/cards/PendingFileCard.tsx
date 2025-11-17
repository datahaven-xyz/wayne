import { Badge, Card, Divider, Group, rem, Stack, Text } from '@mantine/core';
import { IconClock, IconFile } from '@tabler/icons-react';
import type { JSX } from 'react';
import { InfoTooltipIcon } from '@/components/InfoTooltipIcon/InfoTooltipIcon';
import type { PendingFile } from '@/state/pendingFiles/pendingFiles.atoms';

type Props = {
  file: PendingFile;
};

export const PendingFileCard = ({ file }: Props): JSX.Element => {
  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      style={{
        textAlign: 'left',
        wordBreak: 'break-all',
        cursor: 'default',
        opacity: 0.6,
      }}
      aria-label={`${file.name} is pending`}
    >
      <Group justify="space-between" wrap="nowrap" align="flex-start">
        <Group gap="sm" wrap="nowrap" align="center">
          <IconClock size={18} />
          <Stack gap={2} miw={0}>
            <Group gap={6} align="center">
              <Text fw={600} lineClamp={1}>
                {file.name}
              </Text>
              <InfoTooltipIcon>
                This file is being created and will appear once the transaction
                is confirmed
              </InfoTooltipIcon>
            </Group>

            <Group gap="xs" align="center" wrap="wrap">
              <Badge
                variant="light"
                size="sm"
                leftSection={<IconFile size={12} />}
              >
                Pending
              </Badge>
              <Text size="sm" c="dimmed">
                Awaiting confirmation
              </Text>
            </Group>
          </Stack>
        </Group>
      </Group>

      <Divider my="sm" />

      <Text size="xs" c="dimmed" style={{ marginTop: rem(2) }}>
        The file will appear automatically once the transaction finalizes.
      </Text>
    </Card>
  );
};
