'use client';

import { Button, Group, Radio, Stack, Text, TextInput } from '@mantine/core';
import { useState } from 'react';

export type AddFundsInnerProps = {
  tokenSymbol: string;
  defaultAmount?: string;
  usdPerToken?: number;
  onTransfer?: (amount: number) => void;
};

type Props = AddFundsInnerProps & { close: () => void };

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
        placeholder="Pics of Bruce"
        value={bucketName}
        onChange={(e) => setBucketName(e.currentTarget.value)}
        labelProps={{ fw: 'bold', mb: 'xs' }}
      />

      <Text c="dimmed">Advanced</Text>

      <Group justify="end" mt="md">
        <Button
          variant="subtle"
          fz="sm"
          size="lg"
          color="gray"
          onClick={close}
          px="xs"
        >
          cancel
        </Button>
        <Button size="lg" fz="sm" px={48} disabled={isCreateDisabled}>
          CREATE BUCKET
        </Button>
      </Group>
    </Stack>
  );
};
