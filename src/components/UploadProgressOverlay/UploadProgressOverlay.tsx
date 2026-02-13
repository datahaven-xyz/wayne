'use client';

import {
  ActionIcon,
  Group,
  Paper,
  Progress,
  ScrollArea,
  Stack,
  Text,
  Transition,
} from '@mantine/core';
import { useTimeout } from '@mantine/hooks';
import { IconCheck, IconUpload, IconX } from '@tabler/icons-react';
import { Activity, type JSX } from 'react';
import {
  type FileUploadEntry,
  UploadStatus,
} from '@/state/fileUploads/fileUploads.atoms';
import {
  useActiveUploads,
  useDismissUpload,
} from '@/state/fileUploads/fileUploads.hooks';
import { formatFileSize } from '@/utils/fileSize/fileSize';
import classes from './UploadProgressOverlay.module.css';

const AUTO_DISMISS_MS = 15_000;

export function UploadProgressOverlay(): JSX.Element | null {
  const uploads = useActiveUploads();

  if (uploads.length === 0) {
    return null;
  }

  return (
    <div className={classes.overlay}>
      <Stack gap="xs">
        {uploads.map((entry) => (
          <Transition
            key={entry.id}
            mounted
            transition="slide-up"
            duration={200}
          >
            {(style) => (
              <div style={style}>
                <UploadCard entry={entry} />
              </div>
            )}
          </Transition>
        ))}
      </Stack>
    </div>
  );
}

function UploadCard({ entry }: { entry: FileUploadEntry }): JSX.Element {
  const dismiss = useDismissUpload();

  const isUploading = entry.status === UploadStatus.Uploading;
  const isSuccess = entry.status === UploadStatus.Success;
  const isError = entry.status === UploadStatus.Error;
  const progressColor = isError ? 'red' : isSuccess ? 'teal' : 'dhGreen';

  const { start } = useTimeout(() => dismiss(entry.id), AUTO_DISMISS_MS);

  (isSuccess || isError) && start();

  return (
    <Paper shadow="md" radius="md" p="sm" className={classes.card}>
      <Stack gap={6}>
        <Group justify="space-between" wrap="nowrap" gap="xs">
          <Group gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
            {isSuccess ? (
              <IconCheck size={16} color="var(--mantine-color-teal-6)" />
            ) : (
              <IconUpload size={16} />
            )}
            <Text size="sm" fw={500} truncate="end">
              {entry.fileName}
            </Text>
          </Group>
          <Activity mode={isUploading ? 'hidden' : 'visible'}>
            <ActionIcon
              size="xs"
              variant="subtle"
              color="gray"
              onClick={() => dismiss(entry.id)}
              aria-label="Dismiss"
            >
              <IconX size={14} />
            </ActionIcon>
          </Activity>
        </Group>

        <Progress
          value={100}
          color={progressColor}
          size="sm"
          animated={isUploading}
          striped={isUploading}
        />

        <Group justify="space-between" gap="xs">
          <Text size="xs" c="dimmed">
            {formatFileSize(entry.fileSize)}
          </Text>
          <Text size="xs" c="dimmed">
            {isSuccess ? 'Complete' : isError ? '' : 'Uploading...'}
          </Text>
        </Group>

        <Activity mode={isError ? 'visible' : 'hidden'}>
          <ScrollArea.Autosize mah={60} type="auto" offsetScrollbars>
            <Text size="xs" c="red" className={classes.errorText}>
              {entry.error ?? 'Upload failed'}
            </Text>
          </ScrollArea.Autosize>
        </Activity>
      </Stack>
    </Paper>
  );
}
