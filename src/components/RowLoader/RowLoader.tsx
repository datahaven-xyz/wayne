import { Center, Loader } from '@mantine/core';
import type { JSX } from 'react';

export const RowLoader = (): JSX.Element => {
  return (
    <Center>
      <Loader size={'sm'} type={'dots'} />
    </Center>
  );
};
