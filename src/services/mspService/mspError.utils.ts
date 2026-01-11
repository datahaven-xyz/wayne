function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getStatusFromError(error: unknown): number | null {
  if (!isRecord(error)) return null;
  if (typeof error.status === 'number') return error.status;
  if (typeof error.statusCode === 'number') return error.statusCode;
  return null;
}

export function isMspBucketNotFoundError(error: unknown): boolean {
  return getStatusFromError(error) === 404;
}

export function printMspError(error: unknown, message: string) {
  console.error(message, error);
  if (error instanceof Error && 'body' in error) {
    console.error('* error.body = ');
    console.error(error.body);
  }
}
