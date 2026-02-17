import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageLoader } from '@/components/PageLoader';
import { PreviewPageContent } from '@/components/pages/preview/PreviewPageContent';

const title = 'File Preview - DataHaven App';
const description =
  'Preview a file stored on DataHaven. Supports images, PDFs, and videos with decentralized, tamper-proof storage.';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function FilePreviewPage(
  props: PageProps<'/preview/[chainKey]/[bucketId]/[fileId]'>,
) {
  const { chainKey, fileId, bucketId } = await props.params;

  return (
    <Suspense fallback={<PageLoader />}>
      <PreviewPageContent
        chainKey={chainKey}
        fileId={fileId}
        bucketId={bucketId}
      />
    </Suspense>
  );
}
