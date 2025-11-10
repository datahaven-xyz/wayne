import { Group, Pagination } from '@mantine/core';

type Props = {
  totalPages: number;
  page: number;
  onChange: (p: number) => void;
};

export const PaginationBar = ({ totalPages, page, onChange }: Props) => {
  if (totalPages <= 1) {
    return;
  }

  return (
    <Group justify="center" mt="md">
      <Pagination
        value={page}
        onChange={onChange}
        total={totalPages}
        withControls
        size="md"
        radius="md"
      />
    </Group>
  );
};
