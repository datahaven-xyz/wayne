import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconLink } from '@tabler/icons-react';
import { BucketShareModalContent } from '@/components/modals/BucketShareModal/BucketShareModalContent';
import type { DappBucket } from '@/services/mspService/types';

export const shareBucketModalId = 'shareBucketModal';

const title = (
  <Group align="center" gap="sm" mb="xs">
    <IconLink size={24} />
    <Text fw={700} fz="lg">
      Share bucket
    </Text>
  </Group>
);

// ts-unused-exports:disable-next-line
export const openShareBucketModal = (bucket: DappBucket) => {
  modals.openContextModal({
    modal: shareBucketModalId,
    title,
    size: 'lg',
    radius: 'lg',
    innerProps: {
      bucket,
    },
  });
};

export const BucketShareModal = ({
  context,
  id,
  innerProps,
}: ContextModalProps<{ bucket: DappBucket }>) => (
  <>
    <BucketShareModalContent
      close={() => context.closeModal(id)}
      bucket={innerProps.bucket}
    />
  </>
);
