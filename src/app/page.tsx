import { Text } from '@mantine/core';
import { FileEncryptPoc } from '@/components/FileEncryptPoc/FileEncryptPoc';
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
      <FileEncryptPoc />
    </>
  );
}
