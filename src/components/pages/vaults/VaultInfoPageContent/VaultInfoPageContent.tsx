'use client';

import { Group, Stack } from '@mantine/core';
import type { FileWithPath } from '@mantine/dropzone';
import { IconUpload, IconX } from '@tabler/icons-react';
import { type JSX, useState } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { FileDropZone } from '@/components/FileDropZone';
import { VaultFileTable } from '@/components/pages/vaults/VaultFileTable';

type Props = {
  id: string;
};

export const VaultInfoPageContent = ({ id }: Props): JSX.Element => {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [file, setFile] = useState<FileWithPath>();

  console.log(id);

  return (
    <Stack>
      <Group justify="flex-end">
        <ActionButton
          leftSection={
            isUploadOpen ? (
              <IconX size={20} stroke={1.5} />
            ) : (
              <IconUpload size={20} stroke={1.5} />
            )
          }
          onClick={() => setIsUploadOpen(!isUploadOpen)}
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
          description="Your bucked is ready. Add files to get started."
        />
      )}
      {file && <ActionButton>Upload</ActionButton>}
      <VaultFileTable />
    </Stack>
  );
};
