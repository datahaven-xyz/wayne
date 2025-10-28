export function printMspError(error: unknown, message: string) {
  console.error(message, error);
  if (error instanceof Error && 'body' in error) {
    console.error('* error.body = ');
    console.error(error.body);
  }
}
