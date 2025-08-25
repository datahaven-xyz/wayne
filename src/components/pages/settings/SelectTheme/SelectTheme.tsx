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
import { ThemeKey } from '@/theme/theme.constants';

const iconSize = '16';

export const SelectTheme = (): JSX.Element => {
  const { setColorScheme, colorScheme } = useDappTheme();

  const handleThemeChange = (value: string) => {
    setColorScheme(value as MantineColorScheme);
  };

  return (
    <Stack gap="md">
      <Title order={2}>THEME</Title>
      <SegmentedControl
        value={colorScheme}
        onChange={handleThemeChange}
        w="fit-content"
        data={[
          {
            value: ThemeKey.AUTO,
            label: (
              <SelectLabel
                icon={<IconDeviceLaptop size={iconSize} />}
                label="System"
              />
            ),
          },
          {
            value: ThemeKey.LIGHT,
            label: (
              <SelectLabel icon={<IconSun size={iconSize} />} label="Light" />
            ),
          },
          {
            value: ThemeKey.DARK,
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
