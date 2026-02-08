import { Group, Progress, Skeleton, Stack, Text } from '@mantine/core';
import { Activity, type JSX, useMemo } from 'react';
import { Address } from '@/components/Address/Address';
import { useMSPMetadata } from '@/hooks/chain/substrate/useMSPMetadata';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { getPercentage } from '@/utils/number';

type Props = {
  providerId: string;
};

export function MSPDetails({ providerId }: Props): JSX.Element {
  const { data, isLoading } = useMSPMetadata(providerId);
  const metadata = data?.storageRequest;

  const capacityPercentage = getPercentage(
    metadata?.capacityUsed ?? 0,
    metadata?.capacity ?? 0,
  );

  const capacityLabel = useMemo(() => {
    if (!metadata) return '-';
    return `${formatFileSize(metadata.capacityUsed)} / ${formatFileSize(metadata.capacity)}`;
  }, [metadata]);

  return (
    <>
      <Activity mode={isLoading ? 'visible' : 'hidden'}>
        <Stack gap="sm">
          <Stack gap={4}>
            <Group justify="space-between">
              <Skeleton height={16} width={60} />
              <Skeleton height={16} width={100} />
            </Group>
            <Skeleton height={8} radius="xl" />
          </Stack>
          <Group grow>
            <Skeleton height={16} />
            <Skeleton height={16} />
          </Group>
          <Skeleton height={16} />
          <Skeleton height={16} />
          <Skeleton height={16} />
        </Stack>
      </Activity>

      <Activity mode={!isLoading ? 'visible' : 'hidden'}>
        <Stack gap="sm">
          <Stack gap={4}>
            <Group justify="space-between">
              <Text size="sm" c="dimmed">
                Capacity
              </Text>
              <Text size="sm" fw={500}>
                {capacityLabel}
              </Text>
            </Group>
            <Progress
              value={capacityPercentage}
              size="sm"
              radius="xl"
              color={capacityPercentage > 90 ? 'red' : 'teal'}
            />
          </Stack>

          <Group grow>
            <Group justify="space-between" wrap="nowrap">
              <Text size="sm" c="dimmed">
                Buckets
              </Text>
              <Text size="sm" fw={500}>
                {metadata?.amountOfBuckets ?? '-'}
              </Text>
            </Group>
            <Group justify="space-between" wrap="nowrap">
              <Text size="sm" c="dimmed">
                Value Props
              </Text>
              <Text size="sm" fw={500}>
                {metadata?.amountOfValueProps ?? '-'}
              </Text>
            </Group>
          </Group>

          <Group justify="space-between" wrap="nowrap">
            <Text size="sm" c="dimmed">
              Sign Up Block
            </Text>
            <Text size="sm" fw={500}>
              {metadata?.signUpBlock?.toLocaleString() ?? '-'}
            </Text>
          </Group>

          <Group justify="space-between" wrap="nowrap">
            <Text size="sm" c="dimmed">
              Owner
            </Text>
            <Address
              address={metadata?.ownerAccount ?? ''}
              truncate
              copyable
              pre={6}
              post={4}
            />
          </Group>

          <Group justify="space-between" wrap="nowrap">
            <Text size="sm" c="dimmed">
              Payment Account
            </Text>
            <Address
              address={metadata?.paymentAccount ?? ''}
              truncate
              copyable
              pre={6}
              post={4}
            />
          </Group>
        </Stack>
      </Activity>
    </>
  );
}
