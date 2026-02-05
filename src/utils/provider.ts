export type ProviderStatus =
  | 'active'
  | 'awaitingTopUp'
  | 'insolvent'
  | 'unknown';

export const PROVIDER_STATUS_CONFIG: Record<
  ProviderStatus,
  { label: string; color: string }
> = {
  active: { label: 'Active', color: 'green' },
  awaitingTopUp: { label: 'Awaiting Top-Up', color: 'yellow' },
  insolvent: { label: 'Insolvent', color: 'red' },
  unknown: { label: 'Unknown', color: 'gray' },
};

export const PROVIDER_STATUS_PRIORITY: ProviderStatus[] = [
  'insolvent',
  'awaitingTopUp',
  'active',
  'unknown',
];
