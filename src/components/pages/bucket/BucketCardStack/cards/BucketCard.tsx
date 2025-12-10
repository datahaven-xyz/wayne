import { Badge, Box, Card, Divider, Group, Stack, Text } from '@mantine/core';
import { IconPackage } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import type { JSX } from 'react';
import { BucketRowActionIcon } from '@/components/pages/bucket/BucketRowActionIcon';
import { ICON_SIZE_TABLE } from '@/components/pages/bucket/bucket.constants';
import { TruncatedText } from '@/components/TruncatedText';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappBucket } from '@/services/mspService/types';

type Props = {
  bucket: DappBucket;
  index: number;
};

export const BucketCard = ({ bucket, index }: Props): JSX.Element => {
  const router = useRouter();
  const { key } = useChainConfig();
  const bucketPath = `/${key}/buckets/${bucket.bucketId}`;

  const handleClick = () => router.push(bucketPath);
  const kindColor = bucket.isPublic ? 'green' : 'grape';
  const kindLabel = bucket.isPublic ? 'Public' : 'Private';

  return (
    <Card
      withBorder
      radius="lg"
      p="md"
      onClick={handleClick}
      style={{ textAlign: 'left', cursor: 'pointer' }}
      aria-label={`Open bucket ${bucket.name}`}
      data-bucket-id={bucket.bucketId}
      w="100%"
    >
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start" wrap="nowrap">
          <Group
            gap="sm"
            wrap="nowrap"
            align="flex-start"
            style={{ minWidth: 0 }}
          >
            <IconPackage size={ICON_SIZE_TABLE ?? 20} stroke={1.5} />
            <Stack gap={2} miw={0}>
              <TruncatedText
                text={bucket.name}
                textProps={{ fw: 600 }}
                tooltipProps={{ withArrow: true }}
              />
              <Badge size="sm" variant="light" color={kindColor}>
                {kindLabel}
              </Badge>
            </Stack>
          </Group>

          <Box
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
            aria-hidden="true"
          >
            <BucketRowActionIcon bucket={bucket} />
          </Box>
        </Group>

        <Divider my="xs" />

        <Group justify="space-between" align="flex-end">
          <Stack gap={2}>
            <Text size="xs" c="dimmed">
              Position
            </Text>
            <Text fw={600}>{index + 1}</Text>
          </Stack>
          <Stack gap={2} align="flex-end">
            <Text size="xs" c="dimmed">
              Files
            </Text>
            <Text fw={600}>{bucket.fileCount}</Text>
          </Stack>
        </Group>
      </Stack>
    </Card>
  );
};
