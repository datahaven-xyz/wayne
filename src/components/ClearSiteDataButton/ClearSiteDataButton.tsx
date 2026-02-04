'use client';

import { Text } from '@mantine/core';
import type { JSX } from 'react';
import { useEffectEvent, useState } from 'react';
import { useAddToken } from '@/state/tokens';
import { isWindowDefined } from '@/utils/window';
import {
  clearCacheStorage,
  clearCookies,
  clearIndexedDB,
  clearLocalStorage,
  clearSessionStorage,
  reloadPage,
  unregisterServiceWorkers,
} from '../../utils/clearCache.utils';

export const ClearSiteDataButton = (): JSX.Element => {
  const [isClearing, setIsClearing] = useState(false);
  const addToken = useAddToken();
  const add = useEffectEvent(addToken);

  const clearSiteData = async (): Promise<void> => {
    if (!isWindowDefined() || isClearing) {
      return;
    }

    add('');

    setIsClearing(true);

    try {
      clearLocalStorage();
      clearSessionStorage();
      await clearCookies();
      await clearIndexedDB();
      await clearCacheStorage();
      await unregisterServiceWorkers();
      reloadPage();
    } catch (error) {
      console.error('Error clearing site data:', error);
      setIsClearing(false);
    }
  };

  return (
    <Text
      style={{ cursor: 'pointer' }}
      role="button"
      variant="light"
      c="red"
      size="sm"
      onClick={clearSiteData}
    >
      Issues? Clear cache
    </Text>
  );
};
