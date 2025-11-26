import { Card, Container, Stack, Text, Alert, Group } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import { notFound } from 'next/navigation';
import { ActionButton } from '@/components/ActionButton';
import { getChainConfig } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { mspService } from '@/services/mspService';
import { formatFileSize } from '@/utils/fileSize/fileSize';

const DISCLAIMER_TEXT =
  'Files are uploaded by users and DataHaven is not responsible for the content, security, or copyright status of files.';

interface PageProps {
  params: Promise<{
    chainKey: string;
    bucketId: string;
    fileKey: string;
  }>;
}

async function getFileMetadata(
  chainKey: string,
  bucketId: string,
  fileKey: string,
) {
  try {
    const chain = getChainConfig(chainKey as ChainKey);
    const client = await mspService.createClient(
      chain.mspUrl,
      async () => undefined,
    );
    const fileInfo = await mspService.getFileInfo(client, bucketId, fileKey);
    return fileInfo;
  } catch (error) {
    console.error('Failed to fetch file metadata:', error);
    return null;
  }
}

export default async function DownloadPage(props: PageProps) {
  const { chainKey, bucketId, fileKey } = await props.params;

  const fileInfo = await getFileMetadata(chainKey, bucketId, fileKey);

  if (!fileInfo) {
    notFound();
  }

  const filename = fileInfo.location?.split('/').pop() || fileKey;
  const downloadUrl = `/api/${chainKey}/${bucketId}/files/${fileKey}`;

  return (
    <Container size="md" py="xl">
      <Card withBorder radius="md" p="lg">
        <Stack gap="lg">
          <div>
            <Text size="xl" fw={700} mb="xs">
              File Download
            </Text>
            <Text size="sm" c="dimmed">
              Review file details before downloading
            </Text>
          </div>

          <Alert
            icon={<IconAlertCircle size={16} />}
            title="Legal Disclaimer"
            color="orange"
          >
            <Text size="sm">{DISCLAIMER_TEXT}</Text>
          </Alert>

          <Stack gap="sm">
            <Group justify="space-between">
              <Text fw={600}>File Name:</Text>
              <Text>{filename}</Text>
            </Group>
            <Group justify="space-between">
              <Text fw={600}>File Size:</Text>
              <Text>{formatFileSize(fileInfo.size, 'en')}</Text>
            </Group>
            {fileInfo.uploadedAt && (
              <Group justify="space-between">
                <Text fw={600}>Uploaded:</Text>
                <Text>{fileInfo.uploadedAt.toLocaleDateString()}</Text>
              </Group>
            )}
          </Stack>

          <Group justify="flex-end" mt="md">
            <ActionButton component="a" href={downloadUrl} download={filename}>
              Download File
            </ActionButton>
          </Group>
        </Stack>
      </Card>
    </Container>
  );
}

