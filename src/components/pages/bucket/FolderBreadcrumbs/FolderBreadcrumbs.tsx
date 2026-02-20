'use client';

import { Anchor, Breadcrumbs } from '@mantine/core';
import Link from 'next/link';
import { type JSX, useMemo } from 'react';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappBucket } from '@/services/mspService/types';

type Props = {
  bucket: DappBucket | undefined;
  splittedPath: string[] | undefined;
  isReadOnly?: boolean;
};

const getHref = (basePath: string, index: number, splittedPath: string[]) => {
  return `${basePath}/${splittedPath.slice(0, index + 1).join('/')}`;
};

export const FolderBreadcrumbs = ({
  bucket,
  splittedPath,
  isReadOnly = false,
}: Props): JSX.Element | null => {
  const { key } = useChainConfig();
  const basePrefix = isReadOnly ? `/share/${key}` : `/${key}`;
  const basePath = `${basePrefix}/buckets/${bucket?.bucketId}`;

  const items = useMemo(() => {
    const folders =
      splittedPath
        ?.map((item, index) => ({
          title: item,
          href: getHref(basePath, index, splittedPath),
        }))
        ?.map((item) => (
          <Anchor
            href={item.href}
            key={item.title}
            component={Link}
            c={
              'light-dark(var(--mantine-color-black), var(--mantine-color-dhGreen-6))'
            }
            inherit={false}
          >
            {item.title}
          </Anchor>
        )) ?? [];

    return [
      <Anchor
        href={basePath}
        key="bucket"
        component={Link}
        c={
          'light-dark(var(--mantine-color-black), var(--mantine-color-dhGreen-6))'
        }
        inherit={false}
      >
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
