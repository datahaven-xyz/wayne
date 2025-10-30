import { Badge } from '@mantine/core';
import type { JSX } from 'react';
import type { DappFileStatus } from '@/services/mspService/types';

type Props = {
  status: DappFileStatus;
};

const getColor = (status: DappFileStatus) => {
  switch (status) {
    case 'inProgress':
      return 'blue';
    case 'ready':
      return 'green';
    case 'expired':
      return 'red';
    case 'deletionInProgress':
      return 'yellow';
    default:
      return 'gray';
  }
};

const getLabel = (status: DappFileStatus) => {
  switch (status) {
    case 'inProgress':
      return 'In Progress';
    case 'ready':
      return 'Ready';
    case 'expired':
      return 'Expired';
    case 'deletionInProgress':
      return 'Deletion In Progress';
    default:
      return 'Unknown';
  }
};

export const FileStatus = ({ status }: Props): JSX.Element => {
  return <Badge color={getColor(status)}>{getLabel(status)}</Badge>;
};
