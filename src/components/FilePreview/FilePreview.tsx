'use client';

import { Center, Skeleton, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconFileOff } from '@tabler/icons-react';
import mime from 'mime-types';
import type { JSX } from 'react';
import { ActionButton } from '@/components/ActionButton';
import { isPreviewMimeType } from '@/utils/mimeType/mimeType';
import classes from './FilePreview.module.css';

interface FilePreviewProps {
  previewUrl: string;
  fileName: string;
  downloadUrl: string;
  isLoading?: boolean;
}

function getPreviewCategory(
  mimeType: string | false,
): 'image' | 'pdf' | 'video' | 'unsupported' {
  if (!mimeType || !isPreviewMimeType(mimeType)) {
    return 'unsupported';
  }

  if (mimeType.startsWith('image/')) {
    return 'image';
  }

  if (mimeType === 'application/pdf') {
    return 'pdf';
  }

  if (mimeType.startsWith('video/') || mimeType === 'application/mp4') {
    return 'video';
  }

  return 'unsupported';
}

export function FilePreview({
  previewUrl,
  fileName,
  downloadUrl,
  isLoading,
}: FilePreviewProps): JSX.Element {
  if (isLoading) {
    return (
      <Center className={classes.previewContainer}>
        <Skeleton height={300} width="100%" radius="md" />
      </Center>
    );
  }

  const mimeType = mime.lookup(fileName);
  const category = getPreviewCategory(mimeType);

  if (category === 'image') {
    return (
      <Center className={classes.previewContainer}>
        {/* biome-ignore lint/performance/noImgElement: dynamic backend URL, not a static asset */}
        <img src={previewUrl} alt={fileName} className={classes.previewImage} />
      </Center>
    );
  }

  if (category === 'pdf') {
    return (
      <div className={classes.previewContainer}>
        <iframe
          src={previewUrl}
          title={fileName}
          className={classes.previewIframe}
        />
      </div>
    );
  }

  if (category === 'video') {
    return (
      <Center className={classes.previewContainer}>
        {/* biome-ignore lint/a11y/useMediaCaption: user-uploaded files do not include caption tracks */}
        <video src={previewUrl} controls className={classes.previewVideo}>
          Your browser does not support the video tag.
        </video>
      </Center>
    );
  }

  return (
    <Center className={classes.previewContainer}>
      <Stack align="center" gap="md">
        <ThemeIcon size={64} variant="light" color="gray" radius="xl">
          <IconFileOff size={32} />
        </ThemeIcon>
        <Text c="dimmed" ta="center">
          Preview is not available for this file type.
        </Text>
        <ActionButton
          size="sm"
          onClick={() =>
            window.open(downloadUrl, '_blank', 'noopener,noreferrer')
          }
        >
          Download
        </ActionButton>
      </Stack>
    </Center>
  );
}
