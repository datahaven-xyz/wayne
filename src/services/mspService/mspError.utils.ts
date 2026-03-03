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

function getMspErrorDetails(error: unknown): Record<string, unknown> {
  const details: Record<string, unknown> = {};
  if (error instanceof Error) {
    details.name = error.name;
    details.message = error.message;
    if (error.stack) details.stack = error.stack;
    if ('body' in error)
      details.body = (error as Error & { body: unknown }).body;
    if ('status' in error)
      details.status = (error as Error & { status: unknown }).status;
    if ('statusCode' in error)
      details.statusCode = (
        error as Error & { statusCode: unknown }
      ).statusCode;
    if ('code' in error)
      details.code = (error as Error & { code: unknown }).code;
  }
  if (isRecord(error)) {
    if (error.body !== undefined) details.body = error.body;
    if (error.status !== undefined) details.status = error.status;
    if (error.statusCode !== undefined) details.statusCode = error.statusCode;
    if (error.code !== undefined) details.code = error.code;
    if (error.message !== undefined) details.message = error.message;
    if (error.name !== undefined) details.name = error.name;
  }
  return details;
}

export function printMspError(error: unknown, message: string) {
  const details = getMspErrorDetails(error);
  console.error(message, details);
}
