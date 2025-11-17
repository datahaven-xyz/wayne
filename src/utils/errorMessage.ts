import type { ReactNode } from 'react';

const messageMap = {
  NotEnoughBalance:
    "You don't have enough balance to execute this transaction.",
  Cancelled: 'You rejected the request in your wallet.',
  'User rejected the request': 'You rejected the request in your wallet.',
  BucketNotEmpty:
    'Bucket is not empty. Please delete all files before deleting the bucket.',
};

export function mapErrorMessage(message: string | undefined | ReactNode) {
  if (typeof message === 'string') {
    const found = Object.keys(messageMap).find((key) => message.includes(key));
    if (found) {
      return messageMap[found as keyof typeof messageMap];
    }
    return messageMap[message as keyof typeof messageMap] || message;
  }
  return message;
}
