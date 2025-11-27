import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { SettingsPageContent } from '@/components/pages/settings/SettingsPageContent';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

const title = 'Settings - DataHaven App';
const description =
  'Configure your DataHaven account settings. Manage your preferences, account details, and application settings for your decentralized storage experience.';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function SettingsPage(
  props: PageProps<'/[chainKey]/settings'>,
) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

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
