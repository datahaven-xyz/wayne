import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { IdentityPageContent } from '@/components/pages/identity/IdentityPageContent/IdentityPageContent';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

const pageTitle = 'Identity';

export async function generateMetadata(): Promise<Metadata> {
  const title = pageTitle;
  const description = pageTitle;

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function SettingsPage(
  props: PageProps<'/[chainKey]/settings/identity'>,
) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <Suspense fallback={<PageLoader />}>
          <IdentityPageContent />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
