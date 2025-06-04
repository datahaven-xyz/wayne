import { MainTitle } from '@/components/MainTitle';
import { AccountPageContent } from '@/components/pages/account/AccountPageContent';
import { Center, Container, Loader } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Account';
  const description = 'Account';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function AccountPage() {
  return (
    <Container>
      <MainTitle title="Account" tooltip="Account" />
      <Suspense
        fallback={
          <Center mih={'60vh'}>
            <Loader size={50} />
          </Center>
        }
      >
        <AccountPageContent />
      </Suspense>
    </Container>
  );
}
