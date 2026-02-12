import { Badge, type BadgeProps, Tooltip } from '@mantine/core';
import type { JSX } from 'react';

import {
  type DappFileStatus,
  deletionInProgressFileStatus,
  expiredFileStatus,
  inProgressFileStatus,
  readyFileStatus,
  rejectedFileStatus,
  revokedFileStatus,
} from '@/services/mspService/types';

type Props = BadgeProps & {
  status: DappFileStatus;
};

const DAPP_FILE_STATUS_LABEL_BY_STATUS = new Map<DappFileStatus, string>([
  [inProgressFileStatus, 'In Progress'],
  [readyFileStatus, 'Ready'],
  [expiredFileStatus, 'Expired'],
  [deletionInProgressFileStatus, 'Deletion In Progress'],
  [revokedFileStatus, 'Revoked'],
  [rejectedFileStatus, 'Rejected'],
]);

const DAPP_FILE_STATUS_COLOR_BY_STATUS = new Map<DappFileStatus, string>([
  [inProgressFileStatus, 'blue'],
  [readyFileStatus, 'green'],
  [expiredFileStatus, 'gray'],
  [deletionInProgressFileStatus, 'yellow'],
  [revokedFileStatus, 'orange'],
  [rejectedFileStatus, 'red'],
]);

const STATUS_TOOLTIP_BY_STATUS = new Map<DappFileStatus, string>([
  [
    inProgressFileStatus,
    'Upload is in progress. Waiting for the network to confirm storage.',
  ],
  [
    readyFileStatus,
    'File has been successfully stored and is active and ready to use.',
  ],
  [
    expiredFileStatus,
    'The main storage provider did not fulfill the request. This file is NOT available and should be deleted.',
  ],
  [
    deletionInProgressFileStatus,
    'Deletion is in progress. The file will be removed shortly.',
  ],
  [
    revokedFileStatus,
    'The storage request was manually cancelled by the user. The request has been closed and all stored files have been deleted.',
  ],
  [
    rejectedFileStatus,
    'The storage request was rejected by the main storage provider or expired without being accepted. The request has been closed and all stored files have been deleted.',
  ],
]);

const defaultColor = 'gray';

const getColor = (status: DappFileStatus) =>
  DAPP_FILE_STATUS_COLOR_BY_STATUS.get(status) ?? defaultColor;

const getLabel = (status: DappFileStatus) =>
  DAPP_FILE_STATUS_LABEL_BY_STATUS.get(status) ?? status;

const getTooltip = (status: DappFileStatus) =>
  STATUS_TOOLTIP_BY_STATUS.get(status) ?? status;

export const FileStatus = ({ status, ...props }: Props): JSX.Element => {
  const tooltip = getTooltip(status);

  return (
    <Tooltip w={props.w} label={tooltip} disabled={!tooltip}>
      <Badge color={getColor(status)} {...props}>
        {getLabel(status)}
      </Badge>
    </Tooltip>
  );
};
