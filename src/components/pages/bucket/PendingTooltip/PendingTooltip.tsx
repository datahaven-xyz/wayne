import type { JSX } from 'react';
import { InfoTooltipIcon } from '@/components/InfoTooltipIcon/InfoTooltipIcon';

type Props = {
  type: 'file' | 'bucket' | 'folder';
};

export const PendingTooltip = ({ type }: Props): JSX.Element => {
  return (
    <InfoTooltipIcon>
      This {type} is being created and will appear once the transaction is
      confirmed
    </InfoTooltipIcon>
  );
};
