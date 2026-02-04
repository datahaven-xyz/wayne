import { InfoTooltipIcon } from '@/components/InfoTooltipIcon/InfoTooltipIcon';

const tooltipLabel =
  'This folder will be created as soon as you upload a file to it';

export function VirtualFolderInfoIcon() {
  return <InfoTooltipIcon>{tooltipLabel}</InfoTooltipIcon>;
}
