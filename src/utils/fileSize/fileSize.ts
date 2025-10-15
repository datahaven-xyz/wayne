export function formatFileSize(bytes: number, locale = 'en') {
  if (bytes === 0) {
    return new Intl.NumberFormat(locale, {
      style: 'unit',
      unit: 'byte',
      unitDisplay: 'long',
    }).format(0);
  }

  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte'];
  const kilobyte = 1024;

  // Calculate the power of 1024 to determine the correct unit
  const i = Math.floor(Math.log(bytes) / Math.log(kilobyte));

  // The value in the determined unit
  const value = bytes / kilobyte ** i;

  // Create the formatter with the correct unit
  const formatter = new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: units[i],
    unitDisplay: 'short', // Use 'short' for abbreviations like "MB"
    maximumFractionDigits: 1, // Show up to one decimal place
  });

  return formatter.format(value);
}
