import type { ReactNode } from 'react';

const messageMap = {
  NotEnoughBalance:
    "You don't have enough balance to execute this transaction.",
  Cancelled: 'You rejected the request in your wallet.',
  'User rejected the request': 'You rejected the request in your wallet.',
  BucketNotEmpty:
    'Bucket is not empty. Please delete all files before deleting the bucket.',
  BucketNotFound:
    'Bucket not found. It may have been removed or the ID is incorrect.',
  BucketDoesNotExist:
    'Bucket not found. It may have been removed or the ID is incorrect.',
  'bucket not found':
    'Bucket not found. It may have been removed or the ID is incorrect.',
};

export function mapErrorMessage(message: string | undefined | ReactNode) {
  if (typeof message === 'string') {
    const normalizedMessage = message.toLowerCase();
    const found = Object.keys(messageMap).find((key) =>
      normalizedMessage.includes(key.toLowerCase()),
    );
    if (found) {
      return messageMap[found as keyof typeof messageMap];
    }
    return messageMap[message as keyof typeof messageMap] || message;
  }
  return message;
}
