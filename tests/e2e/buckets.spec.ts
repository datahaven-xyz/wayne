import { expect, test } from './utils/fixtures';

const TEMPORARY_TEST_BUCKET_NAME = 'my-temp-test-bucket-123';
test.describe('Buckets', () => {
  test.beforeEach(async ({ dapp }) => {
    await dapp.setup('/testnet/buckets');
  });

  test('Create new bucket', async ({ page, metamask }) => {
    // Check if Overview title shows
    await page.waitForTimeout(1000);

    await page.getByTestId('button-create-bucket-start').click();

    const proposerInput = page.getByLabel(/Bucket Name/i);
    await expect(proposerInput).toBeVisible();
    await proposerInput.fill(TEMPORARY_TEST_BUCKET_NAME);

    await metamask.approve(() =>
      page.getByTestId('button-create-bucket-submit').click(),
    );
    await page.waitForTimeout(8000);

    await expect(page.getByText(TEMPORARY_TEST_BUCKET_NAME)).toBeVisible();
  });

  test('delete bucket', async ({ page, metamask }) => {
    // Check if Overview title shows
    await page.waitForTimeout(1000);

    const bucketRow = page
      .getByTestId('buckets-table')
      .getByRole('row')
      .filter({ has: page.getByText(TEMPORARY_TEST_BUCKET_NAME) });
    await expect(bucketRow).toBeVisible();

    await bucketRow.getByTestId('bucket-row-menu-open-button').click();

    await metamask.approve(() =>
      page.getByTestId('bucket-row-menu-delete-button').click(),
    );
    await page.waitForTimeout(20000);

    await expect(page.getByText(TEMPORARY_TEST_BUCKET_NAME)).not.toBeVisible();
  });
});
