import type { BrowserContext, Page } from '@playwright/test';
import type { LocalStorage } from './localStorage';
import type { MetaMask } from './metamask';
import type { Wallets } from './wallets';

interface DappParams {
  page: Page;
  context: BrowserContext;
  metamask: MetaMask;
  localStorage: LocalStorage;
  wallets: Wallets;
}

export class Dapp {
  #page: Page;
  #context: BrowserContext;
  #metamask: MetaMask;
  #localStorage: LocalStorage;
  #wallets: Wallets;

  constructor({ page, context, metamask, localStorage, wallets }: DappParams) {
    this.#page = page;
    this.#context = context;
    this.#metamask = metamask;
    this.#localStorage = localStorage;
    this.#wallets = wallets;
  }

  async open(path: string): Promise<void> {
    await this.#page.goto(path, { waitUntil: 'load' });
    await Promise.all(
      this.#context
        .pages()
        .filter((page) => !page.url().includes(path))
        .map((page) => page.close()),
    );
  }
  async setLightMode(): Promise<void> {
    await this.#localStorage.setValue('mantine-color-scheme', 'light');
    await this.#page.reload();
  }

  async setup(path: string): Promise<void> {
    await this.open('chrome://version/');
    await this.#metamask.recover(process.env.E2E_TEST_SEED_PHRASE ?? '');
    await this.#metamask.addChain(); // adding moonbase alpha chain
    await this.open(path);
    await this.#localStorage.setValue('mantine-color-scheme', 'light');
    await this.#localStorage.setValue('cookies_accepted', 'false');
    await this.#localStorage.extendTermsTime();
    await this.#wallets.connectToMetaMask();
  }

  async setupWithoutMM(path: string): Promise<void> {
    await this.open('chrome://version/');
    await this.open(path);
    // Close any automatically opened MetaMask tab if present
    const mmTab = this.#context
      .pages()
      .find(
        (page) =>
          page.url().includes('chrome-extension') &&
          page.url().includes('home.html'),
      );
    if (mmTab && mmTab !== this.#page) {
      await mmTab.close();
    }
    await this.#localStorage.setValue('mantine-color-scheme', 'light');
    await this.#localStorage.setValue('cookies_accepted', 'false');
    await this.#localStorage.extendTermsTime();
  }
}
