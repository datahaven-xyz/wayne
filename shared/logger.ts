type LogLevel = 'info' | 'error' | 'warn' | 'debug' | 'trace';

interface LogEntry {
  level: LogLevel;
  domain: string;
  message: string;
  timestamp: string;
  [key: string]: unknown;
}

class CustomLogger {
  private domain: string;

  constructor(domain: string) {
    this.domain = domain;
  }

  private formatMessage(
    level: LogLevel,
    message: string,
    ...args: unknown[]
  ): string {
    const timestamp = new Date().toISOString();
    const entry: LogEntry = {
      level,
      domain: this.domain,
      message,
      timestamp,
    };

    // Add additional arguments to the entry
    args.forEach((arg, index) => {
      entry[`arg${index}`] = arg;
    });

    if (process.env.NODE_ENV === 'production') {
      return JSON.stringify(entry);
    }

    // Pretty print for development
    const color = {
      info: '\x1b[32m', // green
      error: '\x1b[31m', // red
      warn: '\x1b[33m', // yellow
      debug: '\x1b[36m', // cyan
      trace: '\x1b[35m', // magenta
    }[level];

    const time = new Date(timestamp).toLocaleString();
    const argsStr = Object.entries(entry)
      .filter(([key]) => key.startsWith('arg'))
      .map(([_, value]) => JSON.stringify(value))
      .join(' ');

    return `${color}[${time}] ${level.toUpperCase()} (${this.domain}): ${message} ${argsStr}\x1b[0m`;
  }

  info(message: string, ...args: unknown[]): void {
    console.log(this.formatMessage('info', message, ...args));
  }

  error(error: Error | string, ...args: unknown[]): void {
    if (error instanceof Error) {
      console.error(
        this.formatMessage('error', error.message, error.stack, ...args),
      );
    } else {
      console.error(this.formatMessage('error', error, ...args));
    }
  }

  warn(message: string, ...args: unknown[]): void {
    console.warn(this.formatMessage('warn', message, ...args));
  }

  debug(message: string, ...args: unknown[]): void {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(this.formatMessage('debug', message, ...args));
    }
  }

  trace(message: string, ...args: unknown[]): void {
    if (process.env.NODE_ENV !== 'production') {
      console.trace(this.formatMessage('trace', message, ...args));
    }
  }
}

// ts-unused-exports:disable-next-line
export function createLogger(domain: string) {
  return new CustomLogger(domain);
}
