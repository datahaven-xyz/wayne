import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Account';
  const description = 'Account';

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function AccountPage() {
  return (
    <div>
      <h1>Account</h1>
    </div>
  );
}
