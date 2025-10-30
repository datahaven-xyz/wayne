import { Card, Group, Text, Title } from '@mantine/core';
import {
  Dropzone,
  type DropzoneProps,
  type FileWithPath,
} from '@mantine/dropzone';
import { IconPhoto, IconUpload, IconX } from '@tabler/icons-react';
import type { JSX } from 'react';
import { UPLOAD_MIME_TYPES } from '@/config/mimeTypes';

interface Props extends Partial<DropzoneProps> {
  title: string;
  description: string;
  selectedFile: File | undefined;
  setFile: (file: FileWithPath | undefined) => void;
}

console.log(
  '\x1b[34m████████████████████▓▓▒▒░ FileDropZone.tsx:18 ░▒▒▓▓████████████████████\x1b[0m',
);
console.log('* UPLOAD_MIME_TYPES = ');
console.log(UPLOAD_MIME_TYPES);
console.log(
  '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
);

export const FileDropZone = ({
  title,
  description,
  selectedFile,
  setFile,
  ...props
}: Props): JSX.Element => {
  return (
    <Card>
      <Title order={3} fw={'initial'} mb={10}>
        {title}
      </Title>
      <Dropzone
        multiple={false}
        onDrop={(files) => setFile(files[0])}
        onReject={(files) => console.log('rejected files', files)}
        maxSize={5 * 1024 ** 2}
        accept={UPLOAD_MIME_TYPES}
        {...props}
      >
        <Group
          justify="center"
          gap="xl"
          mih={220}
          style={{ pointerEvents: 'none' }}
        >
          {selectedFile ? (
            <FileDropZoneSelectedContent fileName={selectedFile.name} />
          ) : (
            <FileDropZoneDefaultContent />
          )}
        </Group>
      </Dropzone>
    </Card>
  );
};

// Default content component - shows upload interface and text
const FileDropZoneDefaultContent = (): JSX.Element => (
  <>
    <Dropzone.Accept>
      <IconUpload size={52} color="var(--mantine-color-blue-6)" stroke={1.5} />
    </Dropzone.Accept>
    <Dropzone.Reject>
      <IconX size={52} color="var(--mantine-color-red-6)" stroke={1.5} />
    </Dropzone.Reject>
    <Dropzone.Idle>
      <IconPhoto size={52} color="var(--mantine-color-dimmed)" stroke={1.5} />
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
  </>
);

// Selected content component - shows just the file name with bigger text
const FileDropZoneSelectedContent = ({
  fileName,
}: {
  fileName: string;
}): JSX.Element => (
  <div>
    <Text size="xl" fw={500} ta="center">
      {fileName}
    </Text>
  </div>
);
