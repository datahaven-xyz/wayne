import { expect, test } from './utils/fixtures';

test.describe('Sign In', () => {
  test.beforeEach(async ({ dapp }) => {
    await dapp.setup('/testnet');
  });

  test('should display main page', async ({ page }) => {
    // Check if Overview title shows
    await page.waitForTimeout(2000);
    await expect(page.getByText('OVERVIEW')).toBeVisible();
  });
});
