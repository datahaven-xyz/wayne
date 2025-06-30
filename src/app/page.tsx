import { PWAComponents } from '@/components/PWA';
import { auth } from '@/server/auth';
import { Stack, Text } from '@mantine/core';

export default async function Home() {
  const session = await auth();

  return (
    <Stack gap="lg">
      <Text c="red" size="xl">
        Hello from Mantine
      </Text>
      <Text c="red" size="xl">
        {session?.address}
      </Text>
      <PWAComponents />
    </Stack>
  );
}
