export const ProxyType = {
  Any: 'Any',
  NonTransfer: 'NonTransfer',
  Governance: 'Governance',
  Staking: 'Staking',
  CancelProxy: 'CancelProxy',
  Balances: 'Balances',
  AuthorMapping: 'AuthorMapping',
  IdentityJudgement: 'IdentityJudgement',
} as const;

export type ProxyType = (typeof ProxyType)[keyof typeof ProxyType];

export const STORAGE_PROXY_TYPES: ProxyType[] = [ProxyType.Any] as const;
