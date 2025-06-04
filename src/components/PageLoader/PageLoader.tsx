import { Center, Loader } from '@mantine/core';
import type { JSX } from 'react';

export const PageLoader = (): JSX.Element => {
  return (
    <Center mih={'60vh'}>
      <Loader size={50} />
    </Center>
  );
};
