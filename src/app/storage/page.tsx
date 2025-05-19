import { MainTitle } from '@/components/MainTitle';
import { StoragePageContent } from '@/components/pages/storage/StoragePageContent';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Storage';
  const description = 'Storage';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function StoragePage() {
  return (
    <>
      <MainTitle title="Storage" />
      <StoragePageContent />
    </>
  );
}
