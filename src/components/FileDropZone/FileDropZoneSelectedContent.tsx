import { Image, Stack, Text } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';
import { type JSX, useEffect, useState } from 'react';

interface Props {
  file: File;
}

export function FileDropZoneSelectedContent({ file }: Props): JSX.Element {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file.type.startsWith('image/')) {
      setPreviewUrl(null);
      return undefined;
    }

    const nextUrl = URL.createObjectURL(file);
    setPreviewUrl(nextUrl);

    return () => {
      URL.revokeObjectURL(nextUrl);
    };
  }, [file]);

  return (
    <Stack gap="xs" align="center">
      {previewUrl ? (
        <Image
          src={previewUrl}
          alt={file.name}
          h={140}
          w={140}
          radius="sm"
          fit="contain"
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
