import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { SettingsPageContent } from '@/components/pages/settings/SettingsPageContent';
import { checkAuthentication } from '@/utils/auth';

const pageTitle = 'Settings';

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

export default async function SettingsPage() {
  const isAuthenticated = await checkAuthentication();

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <Suspense fallback={<PageLoader />}>
          <SettingsPageContent />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
