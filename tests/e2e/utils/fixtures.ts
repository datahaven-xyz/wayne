import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { type BrowserContext, test as base, chromium } from '@playwright/test';
import { Dapp } from './dapp';
import { LocalStorage } from './localStorage';
import { MetaMask } from './metamask';
import { Notifications } from './notifications';
import { Wallets } from './wallets';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export const test = base.extend<{
  context: BrowserContext;
  extensionId: string;
  metamask: MetaMask;
  wallets: Wallets;
  notifications: Notifications;
  localStorage: LocalStorage;
  dapp: Dapp;
}>({
  context: async ({}, use) => {
    const pathToExtension = path.resolve(__dirname, '..', 'metamask');

    console.log('*** chromium.launchPersistentContext() ***');
    console.log('pathToExtension', pathToExtension);

    const context = await chromium.launchPersistentContext('', {
      headless: false,
      slowMo: process.env.CI ? 300 : undefined,
      screen: {
        width: 1200,
        height: 900,
      },
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--single-process',
        `--disable-extensions-except=${pathToExtension}`,
        `--load-extension=${pathToExtension}`,
      ],
    });

    console.log('after chromium.launchPersistentContext()');

    await use(context);
    await context.close();
  },
  // not sure if we need it
  extensionId: async ({ context }, use) => {
    let [background] = context.serviceWorkers();

    if (!background) background = await context.waitForEvent('serviceworker');

    const extensionId = background.url().split('/')[2];

    await use(extensionId);
  },
  metamask: async ({ context, page, extensionId }, use) => {
    await use(new MetaMask({ context, page, extensionId }));
  },
  wallets: async ({ page, metamask }, use) => {
    await use(new Wallets({ page, metamask }));
  },
  notifications: async ({ page }, use) => {
    await use(new Notifications({ page }));
  },
  localStorage: async ({ page }, use) => {
    await use(new LocalStorage({ page }));
  },
  dapp: async ({ context, page, metamask, localStorage, wallets }, use) => {
    await use(new Dapp({ context, page, metamask, localStorage, wallets }));
  },
});
export const expect = test.expect;
