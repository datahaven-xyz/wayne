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
      Cookies.set(key, value, {
        expires: new Date(Date.now() + expires),
        path: '/',
        sameSite: 'strict',
        secure: true,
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
      return cookie?.value ?? null;
    },
    setItem: async (key, value) => {
      await window.cookieStore?.set({
        name: key,
        value, // value is a JSON string from jotai createJSONStorage
        expires: Date.now() + expires,
        sameSite: 'strict',
      });
    },
    removeItem: async (key) => {
      await window.cookieStore?.set({
        name: key,
        value: '',
        expires: 0,
      });
    },
  };
}
