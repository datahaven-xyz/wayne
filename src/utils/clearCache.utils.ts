import { isWindowDefined } from '@/utils/window';

export function clearLocalStorage(): void {
  if (!isWindowDefined()) {
    return;
  }
  window.localStorage.clear();
}

export function clearSessionStorage(): void {
  if (!isWindowDefined()) {
    return;
  }
  window.sessionStorage.clear();
}

export async function clearCookies(): Promise<void> {
  if (!isWindowDefined()) {
    return;
  }

  const { default: Cookies } = await import('js-cookie');
  const cookieString = document.cookie;

  if (!cookieString) {
    return;
  }

  const cookies = cookieString.split(';');
  for (const cookie of cookies) {
    const eqPos = cookie.indexOf('=');
    const name = eqPos > -1 ? cookie.substring(0, eqPos).trim() : cookie.trim();

    if (!name) {
      continue;
    }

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

export async function clearIndexedDB(): Promise<void> {
  if (!isWindowDefined() || !('indexedDB' in window)) {
    return;
  }

  try {
    const databases = await indexedDB.databases();
    for (const db of databases) {
      if (!db.name) {
        continue;
      }

      const deleteReq = indexedDB.deleteDatabase(db.name);
      await new Promise<void>((resolve, reject) => {
        deleteReq.onsuccess = () => resolve();
        deleteReq.onerror = () => reject(deleteReq.error);
        deleteReq.onblocked = () => resolve(); // Continue even if blocked
      });
    }
  } catch (error) {
    // IndexedDB might not be available or might fail
    console.warn('Failed to clear IndexedDB:', error);
  }
}

export async function clearCacheStorage(): Promise<void> {
  if (!isWindowDefined() || !('caches' in window)) {
    return;
  }

  try {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map((name) => caches.delete(name)));
  } catch (error) {
    console.warn('Failed to clear Cache Storage:', error);
  }
}

export async function unregisterServiceWorkers(): Promise<void> {
  if (!isWindowDefined() || !('serviceWorker' in navigator)) {
    return;
  }

  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(
      registrations.map((registration) => registration.unregister()),
    );
  } catch (error) {
    console.warn('Failed to unregister Service Workers:', error);
  }
}

export function reloadPage(): void {
  if (!isWindowDefined()) {
    return;
  }
  window.location.reload();
}
