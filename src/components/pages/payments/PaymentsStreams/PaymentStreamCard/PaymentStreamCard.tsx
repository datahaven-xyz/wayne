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
import { useBSPMetadata } from '@/hooks/chain/substrate/useBSPMetadata';
import { useMSPMetadata } from '@/hooks/chain/substrate/useMSPMetadata';
import type { DappPaymentStream } from '@/services/mspService/types';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import { getPercentage } from '@/utils/number';
import { BSPDetails } from './BSPDetails';
import { MSPDetails } from './MSPDetails';
import { ProviderHeader } from './ProviderHeader';
import { StreamStats } from './StreamStats';

interface Props {
  stream: DappPaymentStream;
  count: number;
}

export function PaymentStreamCard({ stream, count }: Props): JSX.Element {
  const [opened, { toggle }] = useDisclosure(false);
  const isMSP = stream.providerType === 'msp';

  const { data: mspData, isLoading: isMSPLoading } = useMSPMetadata(
    isMSP ? stream.provider : '',
  );
  const { data: bspData, isLoading: isBSPLoading } = useBSPMetadata(
    !isMSP ? stream.provider : '',
  );

  const isLoading = isMSP ? isMSPLoading : isBSPLoading;
  const metadata = isMSP ? mspData?.storageRequest : bspData?.storageRequest;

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

      <UnstyledButton onClick={toggle} w="100%">
        <Box px="md" py="sm">
          <Divider py={6} />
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
        <Box
          p="md"
          style={{
            borderBottomLeftRadius: 'var(--mantine-radius-lg)',
            borderBottomRightRadius: 'var(--mantine-radius-lg)',
          }}
        >
          <Activity mode={isLoading ? 'visible' : 'hidden'}>
            <Skeleton h={200} />
          </Activity>
          <Activity mode={!isLoading && isMSP ? 'visible' : 'hidden'}>
            <MSPDetails metadata={mspData?.storageRequest} />
          </Activity>
          <Activity mode={!isLoading && !isMSP ? 'visible' : 'hidden'}>
            <BSPDetails metadata={bspData?.storageRequest} />
          </Activity>
        </Box>
      </Collapse>
    </Card>
  );
}
