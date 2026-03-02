import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageLoader } from '@/components/PageLoader';
import { BucketInfoPageContent } from '@/components/pages/bucket/BucketInfoPageContent';
import type { HexString } from '@/types/hex';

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
    <Suspense fallback={<PageLoader />}>
      <BucketInfoPageContent
        id={id as HexString}
        splittedPath={path}
        isReadOnly
      />
    </Suspense>
  );
}
