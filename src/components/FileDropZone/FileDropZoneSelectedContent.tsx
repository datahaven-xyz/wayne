import { Stack, Text } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';
import type { JSX } from 'react';
import FilePreview from 'reactjs-file-preview';
import classes from './FileDropZoneSelectedContent.module.css';

interface Props {
  file: File;
}

export function FileDropZoneSelectedContent({ file }: Props): JSX.Element {
  const isPdf = file.type === 'application/pdf';
  const isImage = file.type.startsWith('image/');

  return (
    <Stack gap="xs" align="center">
      {isImage || isPdf ? (
        <div className={classes.filePreview}>
          <FilePreview preview={file} />
        </div>
      ) : (
        <IconPhoto size={52} color="var(--mantine-color-dimmed)" stroke={1.5} />
      )}
      <Text size="md" fw={500} ta="center">
        {file.name}
      </Text>
    </Stack>
  );
}
