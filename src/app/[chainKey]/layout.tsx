import type { Metadata } from 'next';
import { AppShell } from '@/components/AppShell';
import type { ChainKey } from '@/config/config.constants';
import { checkAuthentication } from '@/utils/auth';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chainKey: ChainKey }>;
}): Promise<Metadata> {
  const { chainKey } = await params;

  return {
    title: `DataHaven Storage Dapp - ${chainKey}`,
    description: `DataHaven Storage Dapp on ${chainKey} network`,
  };
}

export default async function ChainLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ chainKey: ChainKey }>;
}) {
  const { chainKey } = await params;
  const isAuthenticated = await checkAuthentication(chainKey);

  return <AppShell isAuthenticated={isAuthenticated}>{children}</AppShell>;
}
