import { Card, Group, Text, Title } from '@mantine/core';
import {
  Dropzone,
  type DropzoneProps,
  type FileRejection,
  type FileWithPath,
} from '@mantine/dropzone';
import { showNotification } from '@mantine/notifications';
import { IconPhoto, IconUpload, IconX } from '@tabler/icons-react';
import type { JSX, RefObject } from 'react';
import { UPLOAD_MIME_TYPES } from '@/config/mimeTypes';
import { NOTIFICATION_COLORS } from '@/hooks/notifications/useNotifications';

interface Props extends Partial<DropzoneProps> {
  title: string;
  description: string;
  selectedFile: File | undefined;
  setFile: (file: FileWithPath | undefined) => void;
  ref?: RefObject<HTMLInputElement>;
  onReject?: (files: FileRejection[]) => void;
}

const MAX_FILE_SIZE = 5 * 1024 ** 2;

export const FileDropZone = ({
  title,
  description,
  selectedFile,
  setFile,
  ref,
  onReject,
  ...props
}: Props): JSX.Element => {
  const handleFileReject = (fileRejections: FileRejection[]): void => {
    fileRejections.forEach((rejection) => {
      const fileName = rejection.file.name;
      const isFileTooLarge = rejection.errors.some(
        (error) => error.code === 'file-too-large',
      );

      if (isFileTooLarge) {
        showNotification({
          title: 'File too large',
          message: `'${fileName}' is too large. The maximum file size is 5MB.`,
          color: NOTIFICATION_COLORS.ERROR,
        });
      }
      onReject?.(fileRejections);
    });
  };

  const handleFileDrop = (files: FileWithPath[]): void => {
    const droppedFile = files[0];
    if (droppedFile && droppedFile.size === 0) {
      showNotification({
        title: 'Empty file',
        message: `'${droppedFile.name}' is empty. Please select a file with content.`,
        color: NOTIFICATION_COLORS.ERROR,
      });
      return;
    }
    setFile(droppedFile);
  };
  return (
    <Card>
      <Title order={3} fw={'initial'} mb={10}>
        {title}
      </Title>
      <Dropzone
        multiple={false}
        onDrop={handleFileDrop}
        onReject={(files) => {
          console.log(
            '\x1b[34m████████████████████▓▓▒▒░ FileDropZone.tsx:58 ░▒▒▓▓████████████████████\x1b[0m',
          );
          console.log('* files = ');
          console.log(files);
          console.log(
            '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
          );
          handleFileReject(files);
        }}
        maxSize={MAX_FILE_SIZE}
        accept={UPLOAD_MIME_TYPES}
        {...ref}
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
