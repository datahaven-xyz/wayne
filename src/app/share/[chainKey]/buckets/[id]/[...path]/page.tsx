import { Container } from '@mantine/core';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageLoader } from '@/components/PageLoader';
import { BucketInfoPageContent } from '@/components/pages/bucket/BucketInfoPageContent';

const title = 'Bucket Details - DataHaven App';
const description =
  'View bucket contents in DataHaven. Browse files and folders in a shared bucket with decentralized, tamper-proof storage.';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function ShareBucketPathInfoPage(
  props: PageProps<'/share/[chainKey]/buckets/[id]/[...path]'>,
) {
  const { id, path } = await props.params;

  return (
    <Container>
      <Suspense fallback={<PageLoader />}>
        <BucketInfoPageContent id={id} splittedPath={path} isReadOnly />
      </Suspense>
    </Container>
  );
}
