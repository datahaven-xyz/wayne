'use client';

import { Card, Group, Text, Title } from '@mantine/core';
import {
  Dropzone,
  type DropzoneProps,
  type FileRejection,
} from '@mantine/dropzone';
import { IconPhoto, IconUpload, IconX } from '@tabler/icons-react';
import type { JSX } from 'react';

interface Props extends Partial<DropzoneProps> {
  title: string;
  description: string;
  onDrop: (files: File[]) => void;
  onReject: (fileRejections: FileRejection[]) => void;
}

export const FileDropZone = ({
  title,
  description,
  onDrop,
  onReject,
}: Props): JSX.Element => {
  return (
    <Card>
      <Title order={3} fw={'initial'} mb={10}>
        {title}
      </Title>
      <Dropzone
        onDrop={onDrop}
        onReject={onReject}
        maxSize={5 * 1024 ** 2}
        accept={undefined}
      >
        <Group
          justify="center"
          gap="xl"
          mih={220}
          style={{ pointerEvents: 'none' }}
        >
          <Dropzone.Accept>
            <IconUpload
              size={52}
              color="var(--mantine-color-blue-6)"
              stroke={1.5}
            />
          </Dropzone.Accept>
          <Dropzone.Reject>
            <IconX size={52} color="var(--mantine-color-red-6)" stroke={1.5} />
          </Dropzone.Reject>
          <Dropzone.Idle>
            <IconPhoto
              size={52}
              color="var(--mantine-color-dimmed)"
              stroke={1.5}
            />
          </Dropzone.Idle>

          <div>
            <Text size="md" inline>
              {description || 'Drag files here or click to select files'}
            </Text>
            <Group gap={3}>
              <Text size="sm" inline mt={7}>
                Drag and drop or
              </Text>
              <Text size="sm" inline mt={7} td="underline">
                select from computer
              </Text>
            </Group>
          </div>
        </Group>
      </Dropzone>
    </Card>
  );
};
