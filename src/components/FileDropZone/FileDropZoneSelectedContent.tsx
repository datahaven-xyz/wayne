'use client';

import { Stack, Text } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';
import dynamic from 'next/dynamic';
import type { JSX } from 'react';
import classes from './FileDropZoneSelectedContent.module.css';

const FilePreview = dynamic(
  () => import('reactjs-file-preview').then((module) => module.default),
  { ssr: false },
);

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
