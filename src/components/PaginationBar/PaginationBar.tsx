import { Card, Group, Pagination, Select, Text } from '@mantine/core';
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

  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  const handlePageSizeChange = (value: string | null) => {
    const parsedValue = Number.parseInt(value ?? '', 10);
    if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
      return;
    }

    onPageSizeChange(parsedValue);
    onPageChange(1);
  };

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
            onChange={handlePageSizeChange}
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
            value={page}
            onChange={onPageChange}
            total={totalPages}
            withControls
            size="sm"
            radius="md"
            siblings={1}
            boundaries={1}
          />
        </Group>
      </Group>
    </Card>
  );
};
