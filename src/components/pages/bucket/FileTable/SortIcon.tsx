import {
  IconArrowsVertical,
  IconChevronDown,
  IconChevronUp,
} from '@tabler/icons-react';
import type { JSX } from 'react';
import type { SortDirection, SortField } from './sorting.utils';

type Props = {
  field: SortField;
  sortField: SortField;
  sortDirection: SortDirection;
};

export function SortIcon({
  field,
  sortField,
  sortDirection,
}: Props): JSX.Element {
  if (sortField !== field) {
    return <IconArrowsVertical size={16} style={{ opacity: 0.5 }} />;
  }
  return sortDirection === 'asc' ? (
    <IconChevronUp size={16} />
  ) : (
    <IconChevronDown size={16} />
  );
}
