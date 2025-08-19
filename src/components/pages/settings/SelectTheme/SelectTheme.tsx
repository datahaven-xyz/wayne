import { SegmentedControl, Stack, Title } from '@mantine/core';
import { IconDeviceLaptop, IconMoon, IconSun } from '@tabler/icons-react';
import { useAtomValue, useSetAtom } from 'jotai/react';
import type { JSX } from 'react';
import { SelectLabel } from '@/components/pages/settings/SelectTheme/SelectLabel';
import { selectedThemeKeyAtom } from '@/state/theme/theme.atoms';
import { ThemeKey } from '@/theme';

export const SelectTheme = (): JSX.Element => {
  const selectedTheme = useAtomValue(selectedThemeKeyAtom);
  const setTheme = useSetAtom(selectedThemeKeyAtom);

  const handleThemeChange = (value: string) => {
    setTheme(value as ThemeKey);
  };

  return (
    <Stack gap="md">
      <Title order={2}>THEME</Title>
      <SegmentedControl
        value={selectedTheme}
        onChange={handleThemeChange}
        w="fit-content"
        data={[
          {
            value: ThemeKey.AUTO,
            label: (
              <SelectLabel
                icon={<IconDeviceLaptop size={16} />}
                label="System"
              />
            ),
          },
          {
            value: ThemeKey.LIGHT,
            label: <SelectLabel icon={<IconSun size={16} />} label="Light" />,
          },
          {
            value: ThemeKey.DARK,
            label: <SelectLabel icon={<IconMoon size={16} />} label="Dark" />,
          },
        ]}
        radius="md"
        size="md"
      />
    </Stack>
  );
};
