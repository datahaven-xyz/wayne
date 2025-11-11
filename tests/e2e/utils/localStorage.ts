import type { Page } from '@playwright/test';

interface LocalStorageParams {
  page: Page;
}

export class LocalStorage {
  #page: Page;

  constructor({ page }: LocalStorageParams) {
    this.#page = page;
  }

  async getValue(key: string): Promise<string | undefined> {
    const value = await this.#page.evaluate<string | null>(
      `window.localStorage.getItem('${key}')`,
    );

    if (!value) {
      return;
    }

    return value;
  }

  async setValue(key: string, value: string): Promise<void> {
    await this.#page.evaluate(
      `window.localStorage.setItem('${key}', '${value}')`,
    );
  }

  async removeValue(key: string): Promise<void> {
    await this.#page.evaluate(`window.localStorage.removeItem('${key}')`);
  }

  async extendTermsTime(): Promise<void> {
    const now = new Date();
    const until = (await this.getValue('terms_accepted_util'))?.replaceAll(
      '"',
      '',
    );

    const untilDate = new Date(until || now);

    if (untilDate <= now) {
      now.setMonth(now.getMonth() + 3);
      await this.setValue('terms_accepted_util', now.toISOString());
      await this.#page.reload();
      await this.#page.waitForLoadState();
    }
  }
}
