'use client';

import { Breadcrumbs } from '@mantine/core';
import Link from 'next/link';
import { type JSX, useMemo } from 'react';
import { TruncatedText } from '@/components/TruncatedText';
import { useChainConfig } from '@/hooks/useChainConfig';
import type { DappBucket } from '@/services/mspService/types';
import classes from './FolderBreadcrumbs.module.css';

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
  const { key } = useChainConfig();
  const basePath = `/${key}/buckets/${bucket?.bucketId}`;

  const items = useMemo(() => {
    if (!splittedPath?.length) {
      return undefined;
    }

    const renderLink = (
      label: string | undefined,
      href: string,
      key: string,
    ) => (
      <TruncatedText
        key={key}
        text={label}
        textProps={{
          component: Link,
          href,
          className: classes.link,
        }}
        tooltipProps={{ withArrow: true }}
      />
    );

    const folders =
      splittedPath
        ?.map((item, index) => ({
          title: item,
          href: getHref(basePath, index, splittedPath),
        }))
        ?.map((item) => renderLink(item.title, item.href, item.title)) ?? [];

    return [renderLink(bucket?.name, basePath, 'bucket'), ...folders];
  }, [splittedPath, basePath, bucket]);

  if (!items || !bucket) {
    return null;
  }

  return <Breadcrumbs className={classes.breadcrumbs}>{items}</Breadcrumbs>;
};
