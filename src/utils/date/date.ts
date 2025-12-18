const DEFAULT_LOCALE = 'en-GB';
const DEFAULT_OPTIONS: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
};

function normalizeDateInput(date: number | Date): Date {
  if (date instanceof Date) {
    return date;
  }

  if (typeof date === 'number') {
    if (date < 1e10) {
      return new Date(date * 1000);
    }
    return new Date(date);
  }
  return new Date(date);
}

// ts-unused-exports:disable-next-line
export function formatDate(
  date: number | Date,
  options = DEFAULT_OPTIONS,
  locale = DEFAULT_LOCALE,
) {
  const normalizedDate = normalizeDateInput(date);

  if (normalizedDate.toString() === 'Invalid Date') {
    return 'Invalid Date';
  }

  return new Intl.DateTimeFormat(locale, options).format(normalizedDate);
}

// ts-unused-exports:disable-next-line
export function dayDiffFromToday(target: Date) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const t = new Date(target);
  t.setHours(0, 0, 0, 0);
  return Math.max(0, Math.ceil((t.getTime() - start.getTime()) / 86_400_000));
}

// ts-unused-exports:disable-next-line
export const toDate = (value: string | Date) =>
  value instanceof Date ? value : new Date(value);

// ts-unused-exports:disable-next-line
export const addDays = (date: Date, days: number) => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};

export function isExpired(timestamp: number): boolean {
  return Date.now() > timestamp;
}

interface FormatDurationOptions {
  precision?: number;
  style?: 'compact' | 'long';
}

export function formatDurationFromSeconds(
  seconds: number,
  { precision = 2, style = 'compact' }: FormatDurationOptions = {},
) {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return 'Not available';
  }

  const units = [
    {
      compact: 'y',
      singular: 'year',
      plural: 'years',
      value: 31_536_000,
    },
    {
      compact: 'mo',
      singular: 'month',
      plural: 'months',
      value: 2_592_000,
    },
    {
      compact: 'd',
      singular: 'day',
      plural: 'days',
      value: 86_400,
    },
    {
      compact: 'h',
      singular: 'hour',
      plural: 'hours',
      value: 3_600,
    },
    {
      compact: 'm',
      singular: 'minute',
      plural: 'minutes',
      value: 60,
    },
    {
      compact: 's',
      singular: 'second',
      plural: 'seconds',
      value: 1,
    },
  ];

  let remaining = Math.floor(seconds);
  const parts: string[] = [];

  for (const unit of units) {
    if (remaining < unit.value) {
      continue;
    }

    const count = Math.floor(remaining / unit.value);
    remaining -= count * unit.value;

    const label =
      style === 'compact'
        ? unit.compact
        : count === 1
          ? unit.singular
          : unit.plural;

    parts.push(style === 'compact' ? `${count}${label}` : `${count} ${label}`);

    if (parts.length >= precision) {
      break;
    }
  }

  if (parts.length === 0) {
    return style === 'compact' ? '<1m' : 'less than a minute';
  }

  return style === 'compact' ? parts.join(' ') : parts.join(', ');
}
