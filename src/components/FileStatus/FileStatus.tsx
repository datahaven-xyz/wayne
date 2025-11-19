import { Badge, Tooltip } from '@mantine/core';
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

const STATUS_TOOLTIP_BY_STATUS = new Map<DappFileStatus, string>([
  [
    inProgressFileStatus,
    'Upload is currently in progress. Please wait for the network to confirm storage.',
  ],
  [
    readyFileStatus,
    'File is successfully stored, active, and ready for access.',
  ],
  [
    expiredFileStatus,
    'The main storage provider did not fulfill the request. This file is NOT available and should be deleted.',
  ],
  [
    deletionInProgressFileStatus,
    'Deletion is currently in progress. The file will be removed shortly.',
  ],
]);

const getColor = (status: DappFileStatus) =>
  DAPP_FILE_STATUS_COLOR_BY_STATUS.get(status) ?? 'gray';

const getLabel = (status: DappFileStatus) =>
  DAPP_FILE_STATUS_LABEL_BY_STATUS.get(status) ?? 'Unknown';

const getTooltip = (status: DappFileStatus) =>
  STATUS_TOOLTIP_BY_STATUS.get(status) ?? '';

export const FileStatus = ({ status }: Props): JSX.Element => {
  const tooltip = getTooltip(status);

  return (
    <Tooltip label={tooltip} disabled={!tooltip}>
      <Badge color={getColor(status)}>{getLabel(status)}</Badge>
    </Tooltip>
  );
};
