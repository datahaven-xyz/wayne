'use client';

import { Box, Group, Skeleton, Stack } from '@mantine/core';
import { IconUpload } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { BackButton } from '@/components/BackButton/BackButton';
import { MainTitle } from '@/components/MainTitle';
import { openFileUploadModal } from '@/components/modals/FileUploadModal';
import { PageLoader } from '@/components/PageLoader';
import { VaultFileTable } from '@/components/pages/bucket/VaultFileTable';
import { useBucket, useFileList } from '@/hooks/dataHaven/msp/useDhSdk';

type Props = {
  id: string;
  path?: string;
};

export const BucketInfoPageContent = ({ id, path }: Props): JSX.Element => {
  const { data: bucket, isLoading: isBucketLoading } = useBucket(id);
  const { data: filesResult, isLoading: isFilesLoading } = useFileList(
    id,
    path,
  );

  const isLoading = isBucketLoading || isFilesLoading;

  return isFilesLoading ? (
    <PageLoader />
  ) : (
    <>
      {isBucketLoading ? (
        <Box mb={'lg'}>
          <Skeleton height={44} width={320} radius="md" />
        </Box>
      ) : (
        <MainTitle
          title={path ? path : (bucket?.name ?? 'Vault')}
          tooltip={`Vault info page for the vault ${id}`}
        />
      )}

      <Stack gap="md">
        <Group justify="space-between">
          <BackButton />
          <ActionButton
            leftSection={<IconUpload size={20} stroke={1.5} />}
            onClick={() => openFileUploadModal(path, bucket!)}
            disabled={isLoading}
          >
            Upload
          </ActionButton>
        </Group>
        {filesResult?.files && <VaultFileTable files={filesResult.files} />}
      </Stack>
    </>
  );
};
