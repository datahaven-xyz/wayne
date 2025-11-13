import type { Page } from '@playwright/test';

interface NotificationsParams {
  page: Page;
}

export class Notifications {
  private page: Page;

  constructor({ page }: NotificationsParams) {
    this.page = page;
  }

  async waitForTransactionSuccess(): Promise<void> {
    await this.waitForTransactionSent();
    await this.waitForTransactionConfirmed();
  }

  async waitForTransactionSent(): Promise<void> {
    await this.#waitAndClose('transaction sent', 9000);
  }

  async waitForTransactionConfirmed(): Promise<void> {
    await this.#waitAndClose('transaction confirmed', 45000);
  }

  async #waitAndClose(text: string, timeout: number): Promise<void> {
    const notification = this.page.getByRole('alert').filter({
      hasText: new RegExp(text),
    });

    await notification.waitFor({ state: 'visible', timeout });
    await notification.getByRole('button').click();
  }
}
