import { fileURLToPath } from 'url';
import { expect, test } from './utils/fixtures';

const TEMPORARY_TEST_BUCKET_NAME = 'my-temp-test-bucket';
const PREDEFINED_BUCKET_NAME = 'my-fancy-predefined-bucket';
const FILE_NAME = 'sample-file.txt';

test.describe('Buckets', () => {
  test.beforeEach(async ({ dapp }) => {
    await dapp.setup('/testnet/buckets');
  });

  test('Predefined bucket lists three files', async ({ page }) => {
    await page.waitForTimeout(1000);
    const bucketRow = page
      .getByTestId('buckets-table')
      .getByRole('row')
      .filter({ has: page.getByText(PREDEFINED_BUCKET_NAME) });
    await expect(bucketRow).toBeVisible();
    await bucketRow.click();
    await page.waitForTimeout(1000);
    const files = page.getByTestId('file-table-row');
    await expect(files).toHaveCount(3);
  });

  test('Create new bucket', async ({ page, metamask }) => {
    await page.waitForTimeout(1000);
    await page.getByTestId('button-create-bucket-start').click();
    const nameInput = page.getByLabel(/Bucket Name/i);
    await expect(nameInput).toBeVisible();
    await nameInput.fill(TEMPORARY_TEST_BUCKET_NAME);
    await metamask.approve(() =>
      page.getByTestId('button-create-bucket-submit').click(),
    );
    await page.waitForTimeout(8000);
    await expect(page.getByText(TEMPORARY_TEST_BUCKET_NAME)).toBeVisible();
  });

  test('Upload file', async ({ page, metamask }) => {
    await page.waitForTimeout(1000);
    const bucketRow = page
      .getByTestId('buckets-table')
      .getByRole('row')
      .filter({ has: page.getByText(TEMPORARY_TEST_BUCKET_NAME) });

    await expect(bucketRow).toBeVisible();
    await bucketRow.click();
    const uploadButton = page.getByRole('button', { name: /upload/i });
    await expect(uploadButton).toBeVisible();
    await uploadButton.click();
    await page.waitForTimeout(1000);
    const testFilePath = fileURLToPath(
      new URL('./sample-file.txt', import.meta.url),
    );
    await page.locator('input[type="file"]').setInputFiles(testFilePath);
    await metamask.approve(() =>
      page.getByText(/Create Storage Request/i).click(),
    );

    await page.waitForTimeout(20000);
    await expect(
      page.getByTestId('file-table-row').getByText(FILE_NAME),
    ).toBeVisible();
  });

  test('Delete file', async ({ page, metamask }) => {
    await page.waitForTimeout(1000);
    const bucketRow = page
      .getByTestId('buckets-table')
      .getByRole('row')
      .filter({ has: page.getByText(TEMPORARY_TEST_BUCKET_NAME) });
    await expect(bucketRow).toBeVisible();
    await bucketRow.click();
    await expect(page.getByRole('button', { name: /upload/i })).toBeVisible();

    const targetFileRow = page
      .getByTestId('file-table-row')
      .filter({ hasText: FILE_NAME });
    await expect(targetFileRow).toBeVisible();

    await targetFileRow.getByTestId('file-row-menu-open-button').click();
    await page.waitForTimeout(1000);

    await metamask.approve(() =>
      page.getByTestId('file-row-menu-delete-button').click(),
    );
    await metamask.approve(async () => {});

    await page.waitForTimeout(30000);
    await expect(
      page.getByTestId('file-table-row').filter({ hasText: FILE_NAME }),
    ).toHaveCount(0);
  });

  test('Delete bucket', async ({ page, metamask }) => {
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
