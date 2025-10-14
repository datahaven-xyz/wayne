import { Anchor, Breadcrumbs } from '@mantine/core';
import Link from 'next/link';
import { type JSX, useMemo } from 'react';
import type { DappBucket } from '@/services/mspService/types';
import { useSelectedChainKey } from '@/state/chain/chain.hooks';

type Props = {
  bucket: DappBucket | undefined;
  splittedPath: string[] | undefined;
};

const getHref = (basePath: string, index: number, splittedPath: string[]) => {
  return `${basePath}/${splittedPath.slice(0, index + 1).join('/')}`;
};

export const FolderBreadcrumbs = ({
  bucket,
  splittedPath,
}: Props): JSX.Element | null => {
  const chainKey = useSelectedChainKey();
  const basePath = `/${chainKey}/buckets/${bucket?.bucketId}`;

  const items = useMemo(() => {
    if (!splittedPath?.length) {
      return undefined;
    }
    const folders =
      splittedPath
        ?.map((item, index) => ({
          title: item,
          href: getHref(basePath, index, splittedPath),
        }))
        ?.map((item) => (
          <Anchor href={item.href} key={item.title} component={Link}>
            {item.title}
          </Anchor>
        )) ?? [];

    return [
      <Anchor href={basePath} key="bucket" component={Link}>
        {bucket?.name}
      </Anchor>,
      ...folders,
    ];
  }, [splittedPath, basePath, bucket]);

  if (!items || !bucket) {
    return null;
  }

  return <Breadcrumbs>{items}</Breadcrumbs>;
};
