'use client';

import { Card, Stack, Title } from '@mantine/core';
import type { JSX } from 'react';
import { SelectTheme } from '@/components/pages/settings/SelectTheme';

export const SettingsPageContent = (): JSX.Element => {
  return (
    <Card>
      <Stack>
        <Title order={1}>Settings</Title>
        <SelectTheme />
      </Stack>
    </Card>
  );
};
