import { type BadgeProps, Badge as MantineBadge } from '@mantine/core';

export const VARIANT = {
  gray: {
    bg: 'var(--mantine-color-gray-filled)',
    c: 'var(--mantine-color-other-white)',
  },

  red: {
    bg: 'var(--mantine-color-red-filled)',
    c: 'var(--mantine-color-other-white)',
  },
  orange: {
    bg: 'var(--mantine-color-other-dhSalmon)',
    c: 'var(--mantine-color-other-white)',
  },
  yellow: {
    bg: '--mantine-color-other-dhYellow',
    c: 'var(--mantine-color-other-white)',
  },
  blue: {
    bg: 'var(--mantine-color-other-dhLightBlue)',
    c: 'var(--mantine-color-other-blue)',
  },
  green: {
    bg: 'var(--mantine-color-green-filled)',
    c: 'var(--mantine-color-other-dhWhite)',
  },
};

interface Props extends BadgeProps {
  children: React.ReactNode;
  variant?: keyof typeof VARIANT;
}

export function Badge({ variant = 'gray', children, ...others }: Props) {
  return (
    <MantineBadge
      fz={10}
      lh={1.2}
      bg={VARIANT[variant].bg}
      c={VARIANT[variant].c}
      style={{ borderRadius: 6 }}
      {...others}
    >
      {children}
    </MantineBadge>
  );
}
