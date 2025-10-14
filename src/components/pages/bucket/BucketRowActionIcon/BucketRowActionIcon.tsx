import { ActionIcon, Menu } from '@mantine/core';
import {
  IconDotsVertical,
  IconPencil,
  IconShare,
  IconTrash,
} from '@tabler/icons-react';
import type { JSX } from 'react';
import { openShareBucketModal } from '@/components/modals/BucketShareModal';
import type { DappBucket } from '@/services/mspService/types';

type Props = {
  bucket: DappBucket;
};

export const BucketRowActionIcon = ({ bucket }: Props): JSX.Element => {
  const onShareMenuClick = () => openShareBucketModal(bucket);

  return (
    <Menu shadow={'md'} position={'left-start'}>
      <Menu.Target>
        <ActionIcon
          title={'options'}
          variant="subtle"
          color="var(--mantine-color-text)"
        >
          <IconDotsVertical size={20} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>{bucket.name}</Menu.Label>
        <Menu.Item
          leftSection={<IconShare size={16} />}
          onClick={onShareMenuClick}
        >
          Share bucket
        </Menu.Item>
        <Menu.Item
          leftSection={<IconPencil size={16} />}
          onClick={() => console.log('clicked: rename bucket')}
        >
          Rename bucket
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item
          color="red"
          leftSection={<IconTrash size={16} />}
          onClick={() => console.log('clicked: delete bucket')}
        >
          Delete bucket
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
