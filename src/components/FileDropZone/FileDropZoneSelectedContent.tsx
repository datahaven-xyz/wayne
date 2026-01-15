'use client';

import { Box, Image, Stack, Text } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';
import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import classes from './FileDropZoneSelectedContent.module.css';

interface Props {
  file: File;
}

const MAX_PREVIEW_SIZE_MB = 15;
const MAX_PREVIEW_SIZE = MAX_PREVIEW_SIZE_MB * 1024 ** 2;
const PREVIEW_SIZE = 180;

export function FileDropZoneSelectedContent({ file }: Props): JSX.Element {
  const isPdf = file.type === 'application/pdf';
  const isImage = file.type.startsWith('image/');
  const isPreviewSizeAllowed = file.size <= MAX_PREVIEW_SIZE;
  const previewUrl = useFilePreview(
    file,
    (isImage || isPdf) && isPreviewSizeAllowed,
  );

  return (
    <Stack gap="xs" align="center">
      <Box className={classes.previewBox}>
        {previewUrl && isImage ? (
          <Image
            src={previewUrl}
            alt={file.name}
            h={PREVIEW_SIZE}
            w={PREVIEW_SIZE}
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
          <IconPhoto
            size={52}
            color="var(--mantine-color-dimmed)"
            stroke={1.5}
          />
        )}
      </Box>
      <Text
        size="md"
        fw={500}
        ta="center"
        lineClamp={1}
        className={classes.fileName}
      >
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
