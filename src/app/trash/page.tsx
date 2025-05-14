import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Trash';
  const description = 'Trash';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function TrashPage() {
  return (
    <div>
      <h1>Trash</h1>
    </div>
  );
}
