import { SigningPoc } from '@/components/SingingPoc/SigningPoc';
import { auth } from '@/server/auth';
import { Text } from '@mantine/core';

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
      <SigningPoc />
    </>
  );
}
