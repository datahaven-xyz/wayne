import { Container, Stack, Text, Button } from '@mantine/core';
import Link from 'next/link';
import { getChainConfig } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';

interface NotFoundProps {
  params: Promise<{
    chainKey: string;
  }>;
}

export default async function NotFound(props: NotFoundProps) {
  const { chainKey } = await props.params;

  try {
    const chain = getChainConfig(chainKey as ChainKey);
    const homeUrl = `/${chain.key}`;

    return (
      <Container size="md" py="xl">
        <Stack gap="lg" align="center">
          <div>
            <Text size="xl" fw={700} ta="center" mb="xs">
              File Not Found
            </Text>
            <Text size="sm" c="dimmed" ta="center">
              The file you are looking for does not exist or is no longer
              available.
            </Text>
          </div>
          <Button component={Link} href={homeUrl} variant="light">
            Go to Home
          </Button>
        </Stack>
      </Container>
    );
  } catch {
    // If chainKey is invalid, redirect to default
    return (
      <Container size="md" py="xl">
        <Stack gap="lg" align="center">
          <div>
            <Text size="xl" fw={700} ta="center" mb="xs">
              File Not Found
            </Text>
            <Text size="sm" c="dimmed" ta="center">
              The file you are looking for does not exist or is no longer
              available.
            </Text>
          </div>
        </Stack>
      </Container>
    );
  }
}

