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
    <div>
      <h1>Storage</h1>
    </div>
  );
}
