'use client';

import { Group, Radio, Stack, Text, TextInput } from '@mantine/core';
import { useState } from 'react';
import { ActionCallButton } from '@/components/ActionCallButton';
import { TransparentButton } from '@/components/TransparentButton';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import { useCreateBucket } from '@/hooks/dataHaven/storageHub/useCreateBucked';

type Props = { close: () => void };

export const CreateBucketModalContent = ({ close }: Props) => {
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');
  const [bucketName, setBucketName] = useState<string>('');
  const { refetch } = useBucketList();

  const isCreateDisabled = bucketName.trim().length === 0;

  const { createBucket, isLoading, isError, isSuccess, error } =
    useCreateBucket({
      onSuccess: () => {
        refetch();
        close();
      },
    });

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ CreateBucketModalContent.tsx:27 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* isLoading = ');
  console.log(isLoading);
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  return (
    <Stack gap="lg">
      <Text>
        Create a new bucket to organize and store your data. Choose between a
        public bucket for shared access or a private encrypted bucket for
        sensitive information.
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

      {isError && <Text c="red">{error?.message}</Text>}
      {isSuccess && <Text c="green">Bucket created successfully</Text>}

      <Group justify="end" mt="md">
        <TransparentButton onClick={close}>cancel</TransparentButton>
        <ActionCallButton
          isLoading={isLoading}
          disabled={isCreateDisabled}
          onClick={() =>
            createBucket({
              bucketName,
              valuePropId: '',
              isPrivate: visibility === 'private',
            })
          }
        >
          CREATE BUCKET
        </ActionCallButton>
      </Group>
    </Stack>
  );
};
