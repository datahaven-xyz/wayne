'use client';

import { ActionIcon } from '@mantine/core';
import { IconArrowUp } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';

const backButtonColor =
  'light-dark(var(--mantine-color-black), var(--mantine-color-dhGreen-6))';

export const UpButton = (): JSX.Element => {
  const router = useRouter();
  const path = usePathname();
  const previousPath = path.split('/').slice(0, -1).join('/');

  return (
    <ActionIcon
      size="lg"
      variant="subtle"
      title="Go Back"
      onClick={() => router.replace(previousPath)}
      c={backButtonColor}
    >
      <IconArrowUp size={20} stroke={1.5} color={backButtonColor} />
    </ActionIcon>
  );
};
