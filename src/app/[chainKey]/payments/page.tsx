import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MainTitle } from '@/components/MainTitle';
import { PageAuthWrapper } from '@/components/PageAuthWrapper';
import { PageLoader } from '@/components/PageLoader';
import { PaymentsPageContent } from '@/components/pages/payments/PaymentsPageContent';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Payments';
  const description = 'Payments';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function PaymentsPage(
  props: PageProps<'/[chainKey]/payments'>,
) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  return (
    <PageAuthWrapper isAuthSSR={isAuthenticated}>
      <Container>
        <MainTitle title="Payment streams" />
        <Suspense fallback={<PageLoader />}>
          <PaymentsPageContent />
        </Suspense>
      </Container>
    </PageAuthWrapper>
  );
}
