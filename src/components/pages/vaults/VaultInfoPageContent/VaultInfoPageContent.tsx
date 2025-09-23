'use client';

import { Box, Group, Skeleton, Stack } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import { IconUpload, IconX } from '@tabler/icons-react';
import { type JSX, useState } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { BackButton } from '@/components/BackButton/BackButton';
import { FileDropZone } from '@/components/FileDropZone';
import { MainTitle } from '@/components/MainTitle';
import { PageLoader } from '@/components/PageLoader';
import { VaultFileTable } from '@/components/pages/vaults/VaultFileTable';
import { useBucket, useFileList } from '@/hooks/dataHaven/msp/useDhSdk';

type Props = {
  id: string;
  path?: string;
};

export const VaultInfoPageContent = ({ id, path }: Props): JSX.Element => {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const { data: bucket, isLoading: isBucketLoading } = useBucket(id);
  const { data: files, isLoading: isFilesLoading } = useFileList(id, path);
  const [file, setFile] = useState<FileWithPath>();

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
            leftSection={
              isUploadOpen ? (
                <IconX size={20} stroke={1.5} />
              ) : (
                <IconUpload size={20} stroke={1.5} />
              )
            }
            onClick={() => setIsUploadOpen((v) => !v)}
            disabled={isLoading}
          >
            {isUploadOpen ? 'Close' : 'Upload'}
          </ActionButton>
        </Group>

        {isUploadOpen && (
          <FileDropZone
            selectedFile={file}
            setFile={setFile}
            radius={'lg'}
            title="Upload Assets"
            description="Your bucket is ready. Add files to get started."
          />
        )}

        {files?.files && <VaultFileTable files={files.files} />}
      </Stack>
    </>
  );
};
