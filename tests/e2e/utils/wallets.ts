import type { Page } from '@playwright/test';
import type { MetaMask } from 'tests/e2e/utils/metamask';

interface WalletsParams {
  page: Page;
  metamask: MetaMask;
}

export class Wallets {
  private page: Page;
  private metamask: MetaMask;

  constructor({ page, metamask }: WalletsParams) {
    this.page = page;
    this.metamask = metamask;
  }

  async connectToMetaMask(): Promise<void> {
    await this.page.waitForTimeout(1000);

    if (
      await this.page
        .getByTestId('connect-wallet-button')
        .isVisible({ timeout: 10000 })
    ) {
      await this.page.getByTestId('connect-wallet-button').click();
      await this.metamask.connect(() =>
        this.page.getByTestId('wallet-selector-io.metamask').click(),
      );

      await this.metamask.approve(() =>
        this.page.getByTestId('w3m-connecting-siwe-sign').click(),
      );
    }
    await this.page.waitForTimeout(1000);

    if (
      await this.page
        .getByTestId('button-signin-msp')
        .isVisible({ timeout: 10000 })
    ) {
      await this.metamask.approve(() =>
        this.page.getByTestId('button-signin-msp').click(),
      );
    }
  }
}
