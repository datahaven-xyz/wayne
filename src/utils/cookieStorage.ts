import { createJSONStorage } from 'jotai/utils';
import type { AsyncStringStorage } from 'jotai/vanilla/utils/atomWithStorage';
import { isWindowDefined } from './window';

export const createCookieStorage = <Value = string | undefined>(
  expires = 24 * 60 * 60 * 1000,
) =>
  createJSONStorage<Value>(() => {
    if (!isWindowDefined()) {
      return createInMemoryStore();
    }

    if (!window.cookieStore) {
      return createUsingCookies(expires);
    }

    return createCookieStore(expires);
  });

function createInMemoryStore(): AsyncStringStorage {
  const store = new Map<string, string>();

  return {
    getItem: async (key) => store.get(key) ?? null,
    setItem: async (key, value) => {
      if (value === '') {
        store.delete(key);
        return;
      }

      store.set(key, value);
    },
    removeItem: async (key) => {
      store.delete(key);
    },
  };
}

function createUsingCookies(expires: number): AsyncStringStorage {
  return {
    getItem: async (key) => {
      const { default: Cookies } = await import('js-cookie');

      return Cookies.get(key) ?? null;
    },
    setItem: async (key, value) => {
      const { default: Cookies } = await import('js-cookie');
      const clean = value.replaceAll(/"/g, '');

      if (clean === '') {
        Cookies.remove(key, { path: '/' });
        return;
      }

      Cookies.set(key, clean, {
        expires: new Date(Date.now() + expires),
        path: '/',
        sameSite: 'strict',
      });
    },
    removeItem: async (key) => {
      const { default: Cookies } = await import('js-cookie');

      Cookies.remove(key, { path: '/' });
    },
  };
}

function createCookieStore(expires: number): AsyncStringStorage {
  return {
    getItem: async (key) => {
      const cookie = await window.cookieStore?.get(key);
      return cookie ? `"${cookie.value as string}"` : null;
    },
    setItem: async (key, value) => {
      if (value === '') {
        await window.cookieStore?.delete(key);
        return;
      }

      await window.cookieStore?.set({
        name: key,
        value: JSON.parse(value),
        expires: Date.now() + expires,
        sameSite: 'strict',
      });
    },
    removeItem: async (key) => {
      await window.cookieStore?.set({
        name: key,
        value: '',
        expires: 0,
        sameSite: 'strict',
      });
    },
  };
}
