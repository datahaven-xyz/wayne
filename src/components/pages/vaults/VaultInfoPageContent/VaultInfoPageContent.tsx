'use client';

import { Group, Stack } from '@mantine/core';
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
          radius="lg"
          title="Upload Assets"
          description="Your bucket is ready. Add files to get started."
          onDrop={(files) => {
            console.log('Files dropped:', files);
          }}
          onReject={(fileRejections) => {
            console.log('File rejections:', fileRejections);
          }}
        />
      )}
      <VaultFileTable />
    </Stack>
  );
};
