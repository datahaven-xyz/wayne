import { Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { MainTitle } from '@/components/MainTitle';

export const Overview = (): JSX.Element => {
  return (
    <Stack>
      <MainTitle title="Overview" tooltip="Overview" />
      <Text> here will be something</Text>
    </Stack>
  );
};
