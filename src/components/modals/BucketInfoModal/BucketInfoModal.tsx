'use client';

import { Group, Stack, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconInfoCircle } from '@tabler/icons-react';
import { BucketInfoModalContent } from '@/components/modals/BucketInfoModal/BucketInfoModalContent';
import type { DappBucket } from '@/services/mspService/types';

export const bucketInfoModalId = 'bucketInfoModal';

const getTitle = (bucket: DappBucket) => (
  <Group align="center" gap="sm" mb="xs">
    <IconInfoCircle size={24} />
    <Stack gap={0}>
      <Text fw={700} fz="lg">
        {bucket.name}
      </Text>
      <Text c="dimmed" fz="sm">
        Bucket technical details
      </Text>
    </Stack>
  </Group>
);

export const openBucketInfoModal = (bucket: DappBucket) => {
  modals.openContextModal({
    modal: bucketInfoModalId,
    title: getTitle(bucket),
    size: 'lg',
    radius: 'lg',
    innerProps: {
      bucket,
    },
  });
};

export const BucketInfoModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<{ bucket: DappBucket }>) => (
  <BucketInfoModalContent
    close={() => context.closeModal(id)}
    bucket={innerProps.bucket}
  />
);
