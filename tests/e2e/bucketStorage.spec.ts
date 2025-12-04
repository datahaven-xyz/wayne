import { fileURLToPath } from 'node:url';
import type { Page } from '@playwright/test';
import {
  bucketRowLocator,
  deleteBucketIfExists,
  getDeterministicBucketName,
  navigateToBucketList,
  openBucket,
} from './utils/buckets';
import { expect, test } from './utils/fixtures';

const TEMPORARY_TEST_BUCKET_NAME = getDeterministicBucketName();
const FILE_NAME = 'sample-file.txt';

const fileRowLocator = (page: Page) =>
  page
    .locator(
      '[data-testid="file-table-row"][data-file-status="ready"], [data-testid="file-table-row"][data-file-status="inProgress"]',
    )
    .filter({ hasText: FILE_NAME });

test.describe('Bucket: Create, upload, delete', async () => {
  test.afterEach(async ({ page, metamask }) => {
    await deleteBucketIfExists(page, metamask, TEMPORARY_TEST_BUCKET_NAME);
  });

  test('Bucket: Create, upload, delete', async ({ page, dapp, metamask }) => {
    const bucketRow = (): ReturnType<typeof bucketRowLocator> =>
      bucketRowLocator(page, TEMPORARY_TEST_BUCKET_NAME);

    await test.step('set up', async () => {
      await dapp.setup('/testnet/buckets');
    });

    await test.step('Clean up stale bucket before creating', async () => {
      await deleteBucketIfExists(page, metamask, TEMPORARY_TEST_BUCKET_NAME);
    });

    await test.step('Create new bucket', async () => {
      await navigateToBucketList(page);
      await page.getByTestId('button-create-bucket-start').click();
      const nameInput = page.getByLabel(/Bucket Name/i);
      await expect(nameInput).toBeVisible();
      await nameInput.fill(TEMPORARY_TEST_BUCKET_NAME);
      await metamask.approve(() =>
        page.getByTestId('button-create-bucket-submit').click(),
      );
      await expect(bucketRow()).toBeVisible({ timeout: 30_000 });
    });

    await test.step('Upload file', async () => {
      await navigateToBucketList(page);
      await openBucket(page, TEMPORARY_TEST_BUCKET_NAME);

      const uploadButton = page.getByRole('button', { name: /upload/i });
      await expect(uploadButton).toBeVisible();
      await uploadButton.click();

      const testFilePath = fileURLToPath(
        new URL('./sample-file.txt', import.meta.url),
      );
      await page.locator('input[type="file"]').setInputFiles(testFilePath);
      await metamask.approve(() =>
        page.getByText(/Create Storage Request/i).click(),
      );

      await expect(fileRowLocator(page)).toBeVisible({ timeout: 30_000 });
    });

    await test.step('Delete file', async () => {
      const targetFileRow = fileRowLocator(page);
      await expect(targetFileRow).toBeVisible();

      await page.waitForTimeout(200);
      await targetFileRow.getByTestId('file-row-menu-open-button').click();
      await metamask.approve(() =>
        page.getByTestId('file-row-menu-delete-button').click(),
      );
      await page.waitForTimeout(200);
      await metamask.approve(async () => {});

      await expect(
        page
          .locator(
            '[data-testid="file-table-row"][data-file-status="deletionInProgress"]',
          )
          .filter({ hasText: FILE_NAME }),
      ).toBeVisible({ timeout: 30_000 });
    });

    await test.step('Delete bucket', async () => {
      await navigateToBucketList(page);
      const row = bucketRow();
      await expect(row).toBeVisible();
      await row.getByTestId('bucket-row-menu-open-button').click();
      await metamask.approve(() =>
        page.getByTestId('bucket-row-menu-delete-button').click(),
      );
      await expect(page.getByText(TEMPORARY_TEST_BUCKET_NAME)).not.toBeVisible({
        timeout: 30_000,
      });
    });
  });
});
