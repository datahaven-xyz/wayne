'use server';

import { env } from '@/env';
import webpush from 'web-push';

webpush.setVapidDetails(
  `mailto:${env.VAPID_EMAIL || 'noreply@datahaven.com'}`,
  env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  env.VAPID_PRIVATE_KEY!,
);

// biome-ignore lint/suspicious/noExplicitAny: for now to test
let subscription: any = null;

// biome-ignore lint/suspicious/noExplicitAny: for now to test
export async function subscribeUser(sub: any) {
  subscription = sub;
  // In a production environment, you would want to store the subscription in a database
  // For example: await db.subscriptions.create({ data: sub })
  return { success: true };
}

export async function unsubscribeUser() {
  subscription = null;
  // In a production environment, you would want to remove the subscription from the database
  // For example: await db.subscriptions.delete({ where: { ... } })
  return { success: true };
}

export async function sendNotification(message: string) {
  if (!subscription) {
    throw new Error('No subscription available');
  }

  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: 'DataHaven Notification',
        body: message,
        icon: '/icon-192x192.png',
      }),
    );
    return { success: true };
  } catch (error) {
    console.error('Error sending push notification:', error);
    return { success: false, error: 'Failed to send notification' };
  }
}
