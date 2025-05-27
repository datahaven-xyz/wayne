import { Card, Group, Text, Title } from '@mantine/core';
import {
  Dropzone,
  type DropzoneProps,
  IMAGE_MIME_TYPE,
} from '@mantine/dropzone';
import { IconPhoto, IconUpload, IconX } from '@tabler/icons-react';
import type { JSX } from 'react';

interface Props extends Partial<DropzoneProps> {
  title: string;
  description: string;
}

export const FileDropZone = ({
  title,
  description,

  ...props
}: Props): JSX.Element => {
  return (
    <Card>
      <Title order={3} fw={'initial'} mb={10}>
        {title}
      </Title>
      <Dropzone
        onDrop={(files) => console.log('accepted files', files)}
        onReject={(files) => console.log('rejected files', files)}
        maxSize={5 * 1024 ** 2}
        accept={IMAGE_MIME_TYPE}
        {...props}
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
              Drag images here or click to select files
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
