import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageLoader } from '@/components/PageLoader';
import { SettingsPageContent } from '@/components/pages/settings/SettingsPageContent';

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
  return (
    <Container>
      <Suspense fallback={<PageLoader />}>
        <SettingsPageContent />
      </Suspense>
    </Container>
  );
}
