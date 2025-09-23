'use client';

import { Group, Radio, Stack, Text, TextInput } from '@mantine/core';
import { useState } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { ActionCallButton } from '@/components/ActionCallButton';

type Props = { close: () => void };

export const CreateBucketModalContent = ({ close }: Props) => {
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');
  const [bucketName, setBucketName] = useState<string>('');

  const isCreateDisabled = bucketName.trim().length === 0;

  return (
    <Stack gap="lg">
      <Text>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a erat id
        est porttitor convallis.
      </Text>

      <Radio.Group
        value={visibility}
        onChange={(v) => setVisibility(v as 'public' | 'private')}
      >
        <Stack gap="sm">
          <Radio value="public" label="Public" />
          <Radio value="private" label="Private (encrypted)" />
        </Stack>
      </Radio.Group>

      <TextInput
        label="Bucket Name"
        size="md"
        placeholder="my-fancy-bucket"
        value={bucketName}
        onChange={(e) => setBucketName(e.currentTarget.value)}
        labelProps={{ fw: 'bold', mb: 'xs' }}
      />

      <Group justify="end" mt="md">
        <ActionButton variant="transparent" onClick={close}>
          cancel
        </ActionButton>
        <ActionCallButton disabled={isCreateDisabled}>
          CREATE BUCKET
        </ActionCallButton>
      </Group>
    </Stack>
  );
};
