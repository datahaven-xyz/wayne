import { Center, HoverCard, type HoverCardProps } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';

interface InfoTooltipProps extends HoverCardProps {
  iconProps?: React.ComponentProps<typeof IconInfoCircle>;
  color?: string;
  hoverable?: boolean;
}

export function InfoTooltipIcon({
  children,
  iconProps,
  color = 'var(--mantine-color-dhBlue-6)',
}: InfoTooltipProps) {
  return (
    <HoverCard position="top-start">
      <HoverCard.Target>
        <Center>
          <IconInfoCircle
            size={iconProps?.size ?? 16}
            stroke={1.5}
            color={color}
          />
        </Center>
      </HoverCard.Target>
      <HoverCard.Dropdown
        style={{
          zIndex: 2000,
          maxWidth: 'min(600px, calc(100vw - 32px))',
          backgroundColor:
            'light-dark(var(--mantine-color-dark-9), var(--mantine-color-white))',
          color:
            'light-dark(var(--mantine-color-white), var(--mantine-color-dark-9))',
        }}
      >
        {children}
      </HoverCard.Dropdown>
    </HoverCard>
  );
}
