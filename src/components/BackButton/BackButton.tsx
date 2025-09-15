'use client';

import { ActionIcon } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import type { JSX } from 'react';

export const BackButton = (): JSX.Element => {
  const router = useRouter();
  const icon = <IconArrowLeft size={20} stroke={1.5} />;

  return (
    <ActionIcon
      size="lg"
      variant="subtle"
      title="Connect Wallet"
      onClick={() => router.back()}
    >
      {icon}
    </ActionIcon>
  );
};
