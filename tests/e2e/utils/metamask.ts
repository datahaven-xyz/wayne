import type { BrowserContext, Page } from '@playwright/test';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';

const metaMaskPassword = process.env.METAMASK_PASSWORD ?? '';

interface MetaMaskParams {
  context: BrowserContext;
  page: Page;
  extensionId: string;
}

interface ChainData {
  name: string;
  rpc: string;
  chainId: number;
  symbol: string;
  explorer: string;
}

const testnet = getChainConfig(ChainKey.TESTNET);
const testnetChain: ChainData = {
  name: testnet.name,
  rpc: testnet.http,
  chainId: testnet.id,
  symbol: testnet.getAssetAmount().symbol ?? 'MOCK',
  explorer: testnet.explorer?.url ?? '',
};

export class MetaMask {
  readonly #context: BrowserContext;
  readonly #page: Page;
  readonly #primaryButton = 'button.mm-button-primary';
  readonly #extensionBaseUrl: string;

  constructor({ context, page, extensionId }: MetaMaskParams) {
    this.#context = context;
    this.#page = page;
    this.#extensionBaseUrl = `chrome-extension://${extensionId}`;
  }

  private getUrl(path: string): string {
    return `${this.#extensionBaseUrl}/${path}`;
  }

  async #open(path: string): Promise<Page> {
    const metamask = await this.#context.newPage();

    await metamask.goto(this.getUrl(path), { waitUntil: 'load' });
    await metamask.waitForTimeout(1000);

    return metamask;
  }

  async #popupOrOpen(
    path: string,
    action: () => Promise<void> = (): Promise<void> => Promise.resolve(),
  ): Promise<Page> {
    const [popup, result] = await Promise.allSettled([
      this.#context.waitForEvent('page', { timeout: 3000 }),
      action(),
    ]);

    if (result.status === 'rejected') {
      throw result.reason;
    }

    if (popup.status === 'fulfilled' && popup.value) {
      return popup.value;
    }

    return this.#open(path);
  }

  async #tryToClickByText(
    page: Page,
    text: string,
    timeout = 5000,
  ): Promise<void> {
    // tries to click element 5 times
    for (let index = 0; index < 5; index++) {
      try {
        await page.getByText(text).click({ timeout });

        break;
        // biome-ignore lint/suspicious/noExplicitAny: allowed in tests
      } catch (error: any) {
        if ('message' in error) {
          console.warn(`Failed to click ${text}.`, error?.message);
        } else {
          console.warn(`Failed to click ${text}.`, error);
        }
      }
    }
  }

  async #tryToClickMultipleByTestID(
    page: Page,
    testIds: string[],
  ): Promise<void> {
    // Try 5 times
    for (let attempt = 0; attempt < 5; attempt++) {
      await Promise.allSettled(
        testIds.map(async (testId) => {
          await page.getByTestId(testId).click({ timeout: 500 });
        }),
      );
    }
  }

  async #fillMnemonic(metamask: Page, mnemonic: string): Promise<void> {
    const words = mnemonic.trim().split(/\s+/);
    // 1) If the tokenized inputs already exist, fill them directly
    const firstToken = metamask.getByTestId('import-srp__srp-word-0');
    if (await firstToken.isVisible({ timeout: 1000 }).catch(() => false)) {
      for (let i = 0; i < words.length; i++) {
        const input = metamask.getByTestId(`import-srp__srp-word-${i}`);
        await input.click();
        await input.fill(''); // clear if any
        await input.pressSequentially(words[i], { delay: 20 }); // type to trigger events
      }
    } else {
      // 2) Otherwise, type into the textarea to trigger tokenization,
      // then fill each tokenized input
      const textarea = metamask.getByTestId('srp-input-import__srp-note');
      await textarea.click();
      await textarea.pressSequentially(`${words[0]} `, { delay: 50 }); // space triggers tokenization

      for (let i = 1; i < words.length; i++) {
        const input = metamask.getByTestId(`import-srp__srp-word-${i}`);
        await input.click();
        await input.pressSequentially(`${words[i]} `, { delay: 20 });
      }
    }
  }

  async recover(mnemonic: string): Promise<void> {
    await this.#close();
    const metamask = await this.#popupOrOpen('home.html#onboarding/welcome');

    await metamask.waitForSelector('[data-testid="onboarding-import-wallet"]', {
      timeout: 25000,
    });
    await metamask.locator('[data-testid="onboarding-import-wallet"]').click();

    await this.#fillMnemonic(metamask, mnemonic);

    await metamask.locator(this.#primaryButton).click();

    if (!metaMaskPassword) {
      throw new Error('MetaMask password is not set');
    }

    await metamask
      .getByTestId('create-password-new-input')
      .fill(metaMaskPassword);
    await metamask
      .getByTestId('create-password-confirm-input')
      .fill(metaMaskPassword);

    await metamask.getByTestId('create-password-terms').click();
    await metamask.locator(this.#primaryButton).click();
    await this.#tryToClickByText(metamask, 'No thanks');
    await metamask.locator(this.#primaryButton).click();
    await metamask.locator(this.#primaryButton).click();
    await metamask.locator(this.#primaryButton).click();

    await metamask.locator('#terms-of-use__checkbox').click();

    const termsBody = metamask.locator('.terms-of-use-popup__body');
    await termsBody.scrollIntoViewIfNeeded();
    await termsBody.hover();
    for (let i = 0; i < 8; i++) {
      await metamask.mouse.wheel(0, 10000);
      await metamask.waitForTimeout(60);
    }

    await metamask.locator(this.#primaryButton).click();

    await this.#tryToClickMultipleByTestID(metamask, [
      'onboarding-complete-done',
      'onboarding-complete-done',
      'pin-extension-done',
      'pin-extension-next',
    ]);

    await metamask.close();
  }

  async addChain(chain = testnetChain): Promise<void> {
    await this.#close();
    const metamask = await this.#open('home.html#settings/networks');

    await this.#tryToClickByText(metamask, 'Add a custom network');

    await metamask.getByTestId('network-form-network-name').fill(chain.name);

    await metamask.getByTestId('test-add-rpc-drop-down').click();
    await this.#tryToClickByText(metamask, 'Add RPC URL');
    await metamask.getByTestId('rpc-url-input-test').fill(chain.rpc);
    await metamask.locator(this.#primaryButton).click();

    await metamask
      .getByTestId('network-form-chain-id')
      .fill(chain.chainId.toString());

    await metamask.getByTestId('network-form-ticker-input').fill(chain.symbol);

    await metamask.getByTestId('test-explorer-drop-down').click();
    await this.#tryToClickByText(metamask, 'Add a block explorer URL');
    await metamask.getByTestId('explorer-url-input').fill(chain.explorer);
    await metamask.locator(this.#primaryButton).click();

    await metamask.locator(this.#primaryButton).click();

    await metamask.waitForTimeout(1500);

    await metamask.close();
  }

  async login(): Promise<void> {
    await this.#close();

    let page: Page | undefined;

    // just try to unlock MetaMask 3 times, sometimes randomly fails
    for (let index = 0; index < 3; index++) {
      page = await this.#popupOrOpen('home.html#unlock');

      if (await page.locator('#critical-error-button').isVisible()) {
        await page.close();
        await this.#page.reload();
        await this.#page.waitForLoadState();
      } else {
        break;
      }
    }

    if (!page) {
      throw new Error('MetaMask is not available');
    }

    await page
      .getByTestId('unlock-password')
      .fill(process.env.METAMASK_PASSWORD ?? '', { timeout: 15000 });
    await page.getByTestId('unlock-submit').click();

    await this.#close();
  }

  async #checkSignInAlert(page: Page): Promise<void> {
    const checkbox = page.getByTestId('alert-modal-acknowledge-checkbox');
    const isVisible = await checkbox
      .isVisible({ timeout: 3000 })
      .catch(() => false);

    if (isVisible) {
      await checkbox.click();
      await page.getByTestId('alert-modal-button').click();

      await page.getByTestId('alert-modal-acknowledge-checkbox').waitFor({
        state: 'visible',
        timeout: 5000,
      });

      const confirmCheckbox = page.getByTestId(
        'alert-modal-acknowledge-checkbox',
      );
      await confirmCheckbox.click();
      await page.getByTestId('confirm-alert-modal-submit-button').click();
    }
  }

  async approve(action: () => Promise<void>): Promise<void> {
    const page = await this.#popupOrOpen(
      'home.html#confirm-transaction',
      action,
    );

    await page.getByTestId('confirm-footer-button').waitFor({
      state: 'visible',
      timeout: 5000,
    });

    const confirm = page.getByTestId('confirm-footer-button');
    await confirm.isEnabled();

    await page.waitForTimeout(1000);
    await confirm.click();

    await this.#checkSignInAlert(page);
    await page.close();
  }

  async connect(action: () => Promise<void>): Promise<void> {
    const page = await this.#popupOrOpen('home.html#connect', action);

    if (await page.locator('div.selected-account__name').isVisible()) {
      await page.close();

      return;
    }
    const confirm = page.getByTestId('confirm-btn');

    await page.waitForTimeout(1000);

    await confirm.click({ timeout: 15000 });

    await page.close();
  }

  async #close(): Promise<void> {
    const pages = this.#context.pages();

    await Promise.all(
      pages
        .filter((page) => page.url().startsWith(this.#extensionBaseUrl))
        .map((page) => page.close()),
    );
  }
}
