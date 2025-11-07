import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { PageKeys } from '@/config/pages.config';

const pageTitle = 'Home';

export async function generateMetadata(): Promise<Metadata> {
  const title = pageTitle;
  const description = pageTitle;

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function Home(props: PageProps<'/[chainKey]'>) {
  const { chainKey } = await props.params;
  redirect(`/${chainKey}/${PageKeys.BUCKETS}`);

  // const { chainKey } = await props.params;
  // const isAuthenticated = await checkAuthentication(chainKey as ChainKey);

  // return (
  //   <PageAuthWrapper isAuthSSR={isAuthenticated}>
  //     <Container>
  //       <Suspense fallback={<PageLoader />}>
  //         <Overview />
  //       </Suspense>
  //     </Container>
  //   </PageAuthWrapper>
  // );
}
