import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { Overview } from '@/components/pages/home/Overview';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

const title = 'DataHaven Wayne app';
const description =
  'DataHaven is a decentralized storage solution built as an Autonomous Verifiable Service, or AVS, secured by the EigenLayer restaking protocol. It’s designed to provide secure, interoperable data storage that works seamlessly with Ethereum, using a network of validators who help keep everything honest and running smoothly. Think of it as a trusted vault in the forest, guarded by many watchers, where data is stored and verified across chains.';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function Home(props: PageProps<'/[chainKey]'>) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <Suspense fallback={<PageLoader />}>
          <Overview />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
