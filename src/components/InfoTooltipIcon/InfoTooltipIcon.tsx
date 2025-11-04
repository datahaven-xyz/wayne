import { Tooltip } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';

export function InfoTooltipIcon({
  tooltipLabel,
  size = 16,
  color = 'var(--mantine-color-dhBlue-6)',
}: {
  tooltipLabel: string;
  color?: string;
  size?: number;
}) {
  return (
    <Tooltip label={tooltipLabel}>
      <IconInfoCircle size={size} stroke={1.5} color={color} />
    </Tooltip>
  );
}
