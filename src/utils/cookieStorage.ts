import { createJSONStorage } from 'jotai/utils';
import type { AsyncStringStorage } from 'jotai/vanilla/utils/atomWithStorage';
import Cookies from 'js-cookie';
import { isWindowDefined } from './window';

export const createCookieStorage = <Value = string | undefined>(
  expires = 24 * 60 * 60 * 1000,
) =>
  createJSONStorage<Value>(() =>
    isWindowDefined()
      ? createAsyncCookieStorage(expires)
      : createInMemoryStore(),
  );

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

function createAsyncCookieStorage(expires: number): AsyncStringStorage {
  return {
    getItem: async (key) => Cookies.get(key) ?? null,
    setItem: async (key, value) => {
      const isHttps =
        typeof window !== 'undefined' && window.location.protocol === 'https:';
      Cookies.set(key, value, {
        expires: new Date(Date.now() + expires),
        path: '/',
        sameSite: 'strict',
        secure: isHttps,
      });
    },
    removeItem: async (key) => {
      Cookies.remove(key, { path: '/' });
    },
  };
}
