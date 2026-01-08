'use client';

import { ActionIcon } from '@mantine/core';
import { IconArrowUp } from '@tabler/icons-react';
import { usePathname, useRouter } from 'next/navigation';
import type { JSX } from 'react';

export const UpButton = (): JSX.Element => {
  const router = useRouter();
  const path = usePathname();
  const previousPath = path.split('/').slice(0, -1).join('/');

  const icon = <IconArrowUp size={20} stroke={1.5} />;

  return (
    <ActionIcon
      size="lg"
      variant="subtle"
      title="Go Back"
      onClick={() => router.replace(previousPath)}
    >
      {icon}
    </ActionIcon>
  );
};
