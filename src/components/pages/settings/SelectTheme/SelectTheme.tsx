import {
  type MantineColorScheme,
  SegmentedControl,
  Stack,
  Title,
} from '@mantine/core';
import { IconDeviceLaptop, IconMoon, IconSun } from '@tabler/icons-react';
import type { JSX } from 'react';
import { SelectLabel } from '@/components/pages/settings/SelectTheme/SelectLabel';
import { useDappTheme } from '@/hooks/theme/useTheme';
import { THEME_KEYS } from '@/theme/theme.constants';
import classes from './SelectTheme.module.css';

const iconSize = '16';

export const SelectTheme = (): JSX.Element => {
  const { setColorScheme, colorScheme } = useDappTheme();

  const handleThemeChange = (value: string) => {
    setColorScheme(value as MantineColorScheme);
  };

  return (
    <Stack gap="md">
      <Title fz={{ base: 16, sm: 20 }} order={2}>
        THEME
      </Title>
      <SegmentedControl
        value={colorScheme}
        onChange={handleThemeChange}
        className={classes.SegmentedControl}
        w="fit-content"
        styles={{
          indicator: {
            background: 'var(--mantine-color-dhGreen-filled)',
          },
        }}
        data={[
          {
            value: THEME_KEYS.AUTO,
            label: (
              <SelectLabel
                icon={<IconDeviceLaptop size={iconSize} />}
                label="System"
              />
            ),
          },
          {
            value: THEME_KEYS.LIGHT,
            label: (
              <SelectLabel icon={<IconSun size={iconSize} />} label="Light" />
            ),
          },
          {
            value: THEME_KEYS.DARK,
            label: (
              <SelectLabel icon={<IconMoon size={iconSize} />} label="Dark" />
            ),
          },
        ]}
        radius="md"
        size="md"
      />
    </Stack>
  );
};
