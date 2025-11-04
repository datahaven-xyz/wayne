import type { Metadata } from 'next';
import { AppShell } from '@/components/AppShell';
import { type ChainKey, DAPP_NAME } from '@/config/config.constants';
import { checkAuthentication } from '@/server/utils/auth';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chainKey: ChainKey }>;
}): Promise<Metadata> {
  const { chainKey } = await params;

  return {
    title: `${DAPP_NAME} - ${chainKey}`,
    description: `${DAPP_NAME} on ${chainKey} network`,
  };
}

export default async function ChainLayout(props: LayoutProps<'/[chainKey]'>) {
  const { chainKey } = await props.params;
  const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  return (
    <AppShell isAuthenticated={isAuthenticated}>{props.children}</AppShell>
  );
}
