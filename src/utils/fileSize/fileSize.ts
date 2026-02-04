type Format = 'short' | 'long' | 'narrow';

export function formatFileSize(
  bytes: number,
  locale = 'en',
  format: Format = 'short',
) {
  if (bytes === 0) {
    return new Intl.NumberFormat(locale, {
      style: 'unit',
      unit: 'byte',
      unitDisplay: 'long',
    }).format(0);
  }

  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte'];
  const kilobyte = 1000;

  const i = Math.floor(Math.log(bytes) / Math.log(kilobyte));
  const value = bytes / kilobyte ** i;

  const formatter = new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: units[i] ?? 'byte',
    unitDisplay: format as 'short' | 'long' | 'narrow',
    maximumFractionDigits: 1,
  });

  return formatter.format(value);
}
