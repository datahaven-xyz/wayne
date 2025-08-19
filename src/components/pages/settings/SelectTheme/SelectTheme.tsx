import { SegmentedControl, Stack, Title } from '@mantine/core';
import { IconDeviceLaptop, IconMoon, IconSun } from '@tabler/icons-react';
import { useAtomValue, useSetAtom } from 'jotai/react';
import type { JSX } from 'react';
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
        data={[
          {
            value: ThemeKey.AUTO,
            label: (
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <IconDeviceLaptop size={16} />
                <span>System</span>
              </div>
            ),
          },
          {
            value: ThemeKey.LIGHT,
            label: (
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <IconSun size={16} />
                <span>Light</span>
              </div>
            ),
          },
          {
            value: ThemeKey.DARK,
            label: (
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <IconMoon size={16} />
                <span>Dark</span>
              </div>
            ),
          },
        ]}
        fullWidth
        radius="md"
        size="md"
      />
    </Stack>
  );
};
