import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { Overview } from '@/components/pages/home/Overview';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

const title = 'DataHaven Wayne app';
const description = `DataHaven is a decentralized, AI-first data storage protocol built for secure, tamper-proof, and censorship-resistant management of both human and AI data, designed to support the next wave of digital transformation across Web3, AI, and real world asset (RWA) verticals. Its core features include cryptographic integrity, programmability, interoperability with Ethereum via EigenLayer's restaking framework, and native EVM compatibility, establishing it as a foundation for verifiable AI agents, federated learning, and decentralized data marketplaces.`;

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
