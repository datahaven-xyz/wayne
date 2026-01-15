'use client';

import { Image, Stack, Text } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';
import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import classes from './FileDropZoneSelectedContent.module.css';

interface Props {
  file: File;
}

export function FileDropZoneSelectedContent({ file }: Props): JSX.Element {
  const isPdf = file.type === 'application/pdf';
  const isImage = file.type.startsWith('image/');
  const previewUrl = useFilePreview(file, isImage || isPdf);

  return (
    <Stack gap="xs" align="center">
      {previewUrl && isImage ? (
        <Image
          src={previewUrl}
          alt={file.name}
          h={140}
          w={140}
          radius="sm"
          fit="contain"
        />
      ) : previewUrl && isPdf ? (
        <iframe
          src={previewUrl}
          title={file.name}
          className={classes.pdfFrame}
        />
      ) : (
        <IconPhoto size={52} color="var(--mantine-color-dimmed)" stroke={1.5} />
      )}
      <Text size="md" fw={500} ta="center">
        {file.name}
      </Text>
    </Stack>
  );
}

function useFilePreview(file: File, isPreviewable: boolean): string | null {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isPreviewable) {
      setPreviewUrl(null);
      return undefined;
    }

    const nextUrl = URL.createObjectURL(file);
    setPreviewUrl(nextUrl);

    return () => {
      URL.revokeObjectURL(nextUrl);
    };
  }, [file, isPreviewable]);

  return previewUrl;
}
