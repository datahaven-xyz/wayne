import { Stack } from '@mantine/core';
import type { JSX } from 'react';
import { MainTitle } from '@/components/MainTitle';

type Props = {};

export const Overview = ({}: Props): JSX.Element => {
  return (
    <Stack>
      <MainTitle title="Overview" tooltip="Overview" />
    </Stack>
  );
};
