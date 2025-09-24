import { ActionIcon, Menu } from '@mantine/core';
import {
  IconDotsVertical,
  IconPencil,
  IconShare,
  IconTrash,
} from '@tabler/icons-react';
import type { JSX } from 'react';
import { openShareVaultModal } from '@/components/modals/VaultShareModal';
import type { Bucket } from '../bucket.types';

type Props = {
  bucket: Bucket;
};

export const VaultRowActionIcon = ({ bucket }: Props): JSX.Element => {
  const onShareMenuClick = () => openShareVaultModal(bucket);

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
          Share vault
        </Menu.Item>
        <Menu.Item
          leftSection={<IconPencil size={16} />}
          onClick={() => console.log('clicked: rename vault')}
        >
          Rename vault
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item
          color="red"
          leftSection={<IconTrash size={16} />}
          onClick={() => console.log('clicked: delete vault')}
        >
          Delete vault
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};
