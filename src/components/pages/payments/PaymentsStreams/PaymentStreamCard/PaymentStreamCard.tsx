import {
  Box,
  Card,
  Collapse,
  Divider,
  Group,
  Skeleton,
  Text,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import { Activity, type JSX, useMemo } from 'react';
import { useBspMetadata } from '@/hooks/chain/substrate/useBspMetadata';
import { useMspMetadata } from '@/hooks/chain/substrate/useMspMetadata';
import type { DappPaymentStream } from '@/services/mspService/types';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { getPercentage } from '@/utils/number';
import { BspDetails } from './BspDetails';
import { MspDetails } from './MspDetails';
import { ProviderHeader } from './ProviderHeader';
import { StreamStats } from './StreamStats';

interface Props {
  stream: DappPaymentStream;
  count: number;
}

export function PaymentStreamCard({ stream, count }: Props): JSX.Element {
  const [opened, { toggle }] = useDisclosure(false);
  const isMsp = stream.providerType === 'msp';

  const { data: mspData, isLoading: isMspLoading } = useMspMetadata(
    isMsp ? stream.provider : '',
  );
  const { data: bspData, isLoading: isBspLoading } = useBspMetadata(
    !isMsp ? stream.provider : '',
  );

  const isLoading = isMsp ? isMspLoading : isBspLoading;
  const metadata = isMsp ? mspData : bspData;

  const isInsolvent = metadata && metadata.capacity <= metadata.capacityUsed;

  const capacityPercentage = getPercentage(
    metadata?.capacityUsed ?? 0,
    metadata?.capacity ?? 0,
  );

  const capacityLabel = useMemo(() => {
    if (!metadata) return '-';
    return `${formatFileSize(metadata.capacityUsed)} / ${formatFileSize(metadata.capacity)}`;
  }, [metadata]);

  return (
    <Card withBorder radius="lg" p={0} shadow="sm">
      <ProviderHeader
        providerType={stream.providerType}
        providerAddress={stream.provider}
        count={count}
        isLoading={isLoading}
        isInsolvent={Boolean(isInsolvent)}
      />

      <StreamStats
        totalAmountPaid={stream.totalAmountPaid}
        costPerTick={stream.costPerTick}
        capacityLabel={capacityLabel}
        capacityPercentage={capacityPercentage}
        isLoading={isLoading}
      />

      <Divider mt={'sm'} />

      <UnstyledButton onClick={toggle} w="100%">
        <Box px="md" py="sm">
          <Group justify="space-between">
            <Text size="sm" fw={500}>
              Provider Details
            </Text>
            {opened ? (
              <IconChevronUp
                size={16}
                color="var(--mantine-color-other-dhSoil)"
              />
            ) : (
              <IconChevronDown
                size={16}
                color="var(--mantine-color-other-dhSoil)"
              />
            )}
          </Group>
        </Box>
      </UnstyledButton>

      <Collapse in={opened}>
        <Box px="md" pb={'md'}>
          <Activity mode={isLoading ? 'visible' : 'hidden'}>
            <Skeleton h={80} />
          </Activity>
          <Activity mode={!isLoading && isMsp ? 'visible' : 'hidden'}>
            <MspDetails metadata={mspData} />
          </Activity>
          <Activity mode={!isLoading && !isMsp ? 'visible' : 'hidden'}>
            <BspDetails metadata={bspData} />
          </Activity>
        </Box>
      </Collapse>
    </Card>
  );
}
