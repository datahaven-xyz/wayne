import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { PageAuthWrapper } from '@/components/PageAuthWrapper/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { BucketsPageContent } from '@/components/pages/bucket/BucketsPageContent';
import type { ChainKey } from '@/config/config.constants';
import { env } from '@/env.mjs';
import { checkAuthentication } from '@/server/utils/auth';

const title = 'DataHaven App';
const description = `DataHaven is a decentralized, AI-first data storage protocol built for secure, tamper-proof, and censorship-resistant management of both human and AI data, designed to support the next wave of digital transformation across Web3, AI, and real world asset (RWA) verticals. Its core features include cryptographic integrity, programmability, interoperability with Ethereum via EigenLayer's restaking framework, and native EVM compatibility, establishing it as a foundation for verifiable AI agents, federated learning, and decentralized data marketplaces.`;

const imageUrl = `${env.NEXT_PUBLIC_REOWN_PROJECT_URL}/images/thumbnail.png`;
const pageUrl = `${env.NEXT_PUBLIC_REOWN_PROJECT_URL}`;

const images = [
  {
    url: imageUrl,
    width: 1184,
    height: 1146,
    alt: 'DataHaven App',
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title,
    description,
    openGraph: { url: pageUrl, title, description, images },
    twitter: { title, description, images },
  };
}

export default async function Home(props: PageProps<'/[chainKey]'>) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <MainTitle visibleFrom="sm" title="Welcome to Wayne" />

        <Suspense fallback={<PageLoader />}>
          <BucketsPageContent />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
