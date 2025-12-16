'use client';

import { Group, Radio, Stack, Text, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { zod4Resolver } from 'mantine-form-zod-resolver';
import { useState } from 'react';
import { z } from 'zod/v4';
import { ActionCallButton } from '@/components/ActionCallButton';
import { TokenAmount } from '@/components/TokenAmount/TokenAmount';
import { TransparentButton } from '@/components/TransparentButton';
import { useBucketDeposit } from '@/hooks/chain/substrate/useBucketDeposit';
import { useCreateBucketContract } from '@/hooks/dataHaven/contracts/useCreateBucketContract';
import { useAddPendingBucket } from '@/state/pendingBuckets/pendingBuckets.hooks';
import { mapErrorMessage } from '@/utils/errorMessage';

type Props = { close: () => void };

const schema = z.object({
  bucketName: z
    .string()
    .min(2, 'Bucket name is required')
    .regex(
      /^[A-Za-z0-9_-]+$/,
      'Only letters, numbers, underscores (_) and hyphens (-) are allowed',
    ),
});

export const CreateBucketModalContent = ({ close }: Props) => {
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');
  const addPendingBucket = useAddPendingBucket();
  const bucketDepositQuery = useBucketDeposit();

  const form = useForm<{ bucketName: string }>({
    initialValues: { bucketName: '' },
    validate: zod4Resolver(schema),
    validateInputOnChange: true,
  });

  // const { createBucket, isLoading, isError, isSuccess, error } =
  //   useCreateBucket({
  //     onSuccess: () => {
  //       addPendingBucket(form.values.bucketName);
  //       close();
  //     },
  //   });

  const {
    createBucket: createBucketContract,
    isLoading,
    isError,
    isSuccess,
    error,
  } = useCreateBucketContract({
    bucketName: form.values.bucketName,
    isPrivate: visibility === 'private',
    onSuccess: () => {
      addPendingBucket(form.values.bucketName);
      close();
    },
  });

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
        {...form.getInputProps('bucketName')}
        label="Bucket Name"
        size="md"
        placeholder="my-fancy-bucket"
        labelProps={{ fw: 'bold', mb: 'xs' }}
      />

      <Group gap="xs">
        <Text fw={600}>Bucket creation cost:</Text>
        <TokenAmount amount={bucketDepositQuery} isLoading={false} />
      </Group>

      {isError && <Text c="red">{mapErrorMessage(error?.message)}</Text>}
      {isSuccess && <Text c="green">Bucket created successfully</Text>}

      <Group justify="end" mt="md" wrap="nowrap">
        <TransparentButton onClick={close}>cancel</TransparentButton>
        <ActionCallButton
          isLoading={isLoading}
          disabled={!form.values.bucketName || !!form.errors.bucketName}
          data-testid={'button-create-bucket-submit'}
          onClick={() => {
            // createBucket({
            //   bucketName: form.values.bucketName,
            //   valuePropId: '',
            //   isPrivate: visibility === 'private',
            // });
            createBucketContract();
          }}
        >
          CREATE BUCKET
        </ActionCallButton>
      </Group>
    </Stack>
  );
};
