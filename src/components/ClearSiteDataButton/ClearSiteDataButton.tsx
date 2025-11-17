'use client';

import { Text } from '@mantine/core';
import type { JSX } from 'react';
import { useState } from 'react';
import { isWindowDefined } from '@/utils/window';

export const ClearSiteDataButton = (): JSX.Element => {
  const [isClearing, setIsClearing] = useState(false);

  const clearSiteData = async (): Promise<void> => {
    if (!isWindowDefined() || isClearing) {
      return;
    }

    setIsClearing(true);

    try {
      // Clear localStorage
      window.localStorage.clear();

      // Clear sessionStorage
      window.sessionStorage.clear();

      // Clear all cookies
      const { default: Cookies } = await import('js-cookie');
      // Get all cookies from document.cookie (needed to get all cookie names)
      const cookieString = document.cookie;
      if (cookieString) {
        const cookies = cookieString.split(';');
        for (const cookie of cookies) {
          const eqPos = cookie.indexOf('=');
          const name =
            eqPos > -1 ? cookie.substring(0, eqPos).trim() : cookie.trim();
          if (name) {
            // Remove cookie with different path and domain options
            Cookies.remove(name, { path: '/' });
            Cookies.remove(name, {
              path: '/',
              domain: window.location.hostname,
            });
            // Try removing with parent domains
            const hostname = window.location.hostname;
            const parts = hostname.split('.');
            for (let i = 0; i < parts.length; i++) {
              const domain = parts.slice(i).join('.');
              Cookies.remove(name, { path: '/', domain: `.${domain}` });
            }
          }
        }
      }

      // Clear IndexedDB
      if ('indexedDB' in window) {
        try {
          const databases = await indexedDB.databases();
          for (const db of databases) {
            if (db.name) {
              const deleteReq = indexedDB.deleteDatabase(db.name);
              await new Promise<void>((resolve, reject) => {
                deleteReq.onsuccess = () => resolve();
                deleteReq.onerror = () => reject(deleteReq.error);
                deleteReq.onblocked = () => resolve(); // Continue even if blocked
              });
            }
          }
        } catch (error) {
          // IndexedDB might not be available or might fail
          console.warn('Failed to clear IndexedDB:', error);
        }
      }

      // Clear Cache Storage
      if ('caches' in window) {
        try {
          const cacheNames = await caches.keys();
          await Promise.all(cacheNames.map((name) => caches.delete(name)));
        } catch (error) {
          console.warn('Failed to clear Cache Storage:', error);
        }
      }

      // Unregister all Service Workers
      if ('serviceWorker' in navigator) {
        try {
          const registrations =
            await navigator.serviceWorker.getRegistrations();
          await Promise.all(
            registrations.map((registration) => registration.unregister()),
          );
        } catch (error) {
          console.warn('Failed to unregister Service Workers:', error);
        }
      }

      // Reload the page to ensure all data is cleared
      window.location.reload();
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
