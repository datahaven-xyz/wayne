import { Badge } from '@mantine/core';
import type { JSX } from 'react';

import {
  type DappFileStatus,
  deletionInProgressFileStatus,
  expiredFileStatus,
  inProgressFileStatus,
  readyFileStatus,
} from '@/services/mspService/types';

type Props = {
  status: DappFileStatus;
};

const DAPP_FILE_STATUS_LABEL_BY_STATUS = new Map<DappFileStatus, string>([
  [inProgressFileStatus, 'In Progress'],
  [readyFileStatus, 'Ready'],
  [expiredFileStatus, 'Expired'],
  [deletionInProgressFileStatus, 'Deletion In Progress'],
]);

const DAPP_FILE_STATUS_COLOR_BY_STATUS = new Map<DappFileStatus, string>([
  [inProgressFileStatus, 'blue'],
  [readyFileStatus, 'green'],
  [expiredFileStatus, 'red'],
  [deletionInProgressFileStatus, 'yellow'],
]);

const getColor = (status: DappFileStatus) =>
  DAPP_FILE_STATUS_COLOR_BY_STATUS.get(status) ?? 'gray';

const getLabel = (status: DappFileStatus) =>
  DAPP_FILE_STATUS_LABEL_BY_STATUS.get(status) ?? 'Unknown';

export const FileStatus = ({ status }: Props): JSX.Element => {
  return <Badge color={getColor(status)}>{getLabel(status)}</Badge>;
};
