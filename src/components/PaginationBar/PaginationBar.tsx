import { Card, Group, Pagination, Select, Text } from '@mantine/core';
import { usePagination } from '@mantine/hooks';
import type { JSX } from 'react';

type Props = {
  totalItems: number;
  page: number;
  pageSize: number;
  onPageChange: (p: number) => void;
  onPageSizeChange: (size: number) => void;
};

const PAGE_SIZE_OPTIONS = [
  { value: '5', label: '5' },
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
  { value: '100', label: '100' },
];

export const PaginationBar = ({
  totalItems,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: Props): JSX.Element => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const pagination = usePagination({
    total: totalPages,
    page,
    onChange: onPageChange,
    siblings: 1,
    boundaries: 1,
  });

  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  return (
    <Card mt="md">
      <Group justify="space-between" wrap="wrap">
        <Group gap="xs">
          <Text visibleFrom="sm" size="md">
            Items per page:
          </Text>
          <Select
            visibleFrom="sm"
            value={pageSize?.toString()}
            onChange={(value) => {
              onPageSizeChange(Number(value));
              onPageChange(1);
            }}
            data={PAGE_SIZE_OPTIONS}
            w={80}
            size="sm"
          />
        </Group>

        <Group gap="xs">
          <Text size="sm">
            {startItem}-{endItem} of {totalItems} items
          </Text>
          <Pagination
            value={pagination.active}
            onChange={pagination.setPage}
            total={totalPages}
            withControls
            size="sm"
            radius="md"
          />
        </Group>
      </Group>
    </Card>
  );
};
