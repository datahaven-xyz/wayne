import { Group, Text } from '@mantine/core';
import { type ContextModalProps, modals } from '@mantine/modals';
import { IconLink } from '@tabler/icons-react';
import { BucketShareModalContent } from '@/components/modals/BucketShareModal/BucketShareModalContent';
import type { Bucket } from '@/components/pages/bucket/bucket.types';

export const shareBucketModalId = 'shareBucketModal';

const title = (
  <Group align="center" gap="sm" mb="xs">
    <IconLink size={24} />
    <Text fw={700} fz="lg">
      Share bucket
    </Text>
  </Group>
);

export const openShareBucketModal = (bucket: Bucket) => {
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
}: ContextModalProps<{ bucket: Bucket }>) => (
  <>
    <BucketShareModalContent
      close={() => context.closeModal(id)}
      bucket={innerProps.bucket}
    />
  </>
);
