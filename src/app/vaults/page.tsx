import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Vaults';
  const description = 'Vaults';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function VaultsPage() {
  return (
    <div>
      <h1>Vaults</h1>
    </div>
  );
}
