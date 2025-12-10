interface MspErrorInfo {
  status: number;
  message: string;
  raw: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function parseMspError(
  error: unknown,
  fallbackMessage = 'Failed to process request',
  fallbackStatus = 500,
): MspErrorInfo {
  const status =
    (isRecord(error) && typeof error.status === 'number' && error.status) ||
    (isRecord(error) &&
      typeof error.statusCode === 'number' &&
      error.statusCode) ||
    fallbackStatus;

  const body = (isRecord(error) && isRecord(error.body) && error.body) || null;

  const messageFromBody =
    (isRecord(body) && typeof body.error === 'string' && body.error) ||
    (isRecord(body) && typeof body.message === 'string' && body.message);

  const message =
    messageFromBody ||
    (isRecord(error) && typeof error.message === 'string' && error.message) ||
    fallbackMessage;

  return { status, message, raw: error };
}
