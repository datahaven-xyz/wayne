export const PageKeys = {
  HOME: 'home',
  BUCKETS: 'buckets',
  // STORAGE: 'storage',
  PAYMENTS: 'payments',
  SETTINGS: 'settings',
  OVERVIEW: 'overview',
  // TRASH: 'trash',
} as const;

export type PageKeys = (typeof PageKeys)[keyof typeof PageKeys];

export const PAGE_KEYS_LIST = Object.values(PageKeys);
