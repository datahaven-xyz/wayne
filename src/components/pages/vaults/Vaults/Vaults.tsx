'use client';
import { Card, ScrollArea, Table, Text } from '@mantine/core';
import type { JSX } from 'react';
import { PageLoader } from '@/components/PageLoader';
import { VaultsRow } from '@/components/pages/vaults/VaultsRow';
import { useBucketList } from '@/hooks/dataHaven/msp/useDhSdk';
import commonClasses from '@/styles/common.module.css';

export const Vaults = (): JSX.Element => {
  const { data, isLoading, isError, error } = useBucketList();

  const rows = data?.map?.((bucket, index) => (
    <VaultsRow
      key={bucket.bucketId}
      vault={{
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

  if (isError) {
    return <Text>Error: {error?.message}</Text>;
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
