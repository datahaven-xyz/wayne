export const formatToken = (n: number) =>
  new Intl.NumberFormat(undefined, { maximumFractionDigits: 4 }).format(n);

export const formatUSD = (n?: number) =>
  n == null
    ? null
    : new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: 'USD',
      }).format(n);
