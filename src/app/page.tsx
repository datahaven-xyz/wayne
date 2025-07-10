import { Text } from '@mantine/core';
import { ShowTokenFromHook } from '@/components/ShowTokenFromHook';
import { auth } from '@/server/auth';

export default async function Home() {
  const session = await auth();

  return (
    <>
      <Text c="red" size="xl">
        Hello from Mantine
      </Text>
      <Text c="red" size="xl">
        {session?.address}
      </Text>
      <Text c="red" size="xl">
        Token from Session on SSR: {session?.mspToken}
      </Text>
      <ShowTokenFromHook />
    </>
  );
}
