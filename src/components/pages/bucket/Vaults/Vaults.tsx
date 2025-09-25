'use client';
import { Card, ScrollArea, Table } from '@mantine/core';
import type { JSX } from 'react';
import { PageLoader } from '@/components/PageLoader';
import { VaultsRow } from '@/components/pages/bucket/VaultsRow';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import commonClasses from '@/styles/common.module.css';

export const Vaults = (): JSX.Element => {
  const { data, isLoading } = useBucketList();

  const rows = data?.map?.((bucket, index) => (
    <VaultsRow
      key={bucket.bucketId}
      bucket={{
        id: bucket.bucketId,
        name: bucket.name,
        modifiedAt: new Date().getDate(),
        createdAt: new Date().getDate(),
      }}
      index={index}
    />
  ));

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <Card mt={'md'}>
      <ScrollArea>
        <Table className={commonClasses.tableTbodyHover}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={30}>{'#'}</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Modified on</Table.Th>
              <Table.Th w={30}>{''}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </ScrollArea>
    </Card>
  );
};
