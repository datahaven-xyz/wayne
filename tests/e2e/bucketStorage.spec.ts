import { fileURLToPath } from 'node:url';
import {
  bucketRowLocator,
  deleteBucketIfExists,
  fileRowLocator,
  getDeterministicBucketName,
  navigateToBucketList,
  openBucket,
  readyFileRowLocator,
} from './utils/buckets';
import { expect, test } from './utils/fixtures';

const BUCKETS_PATH = '/testnet/buckets';
const TEMPORARY_TEST_BUCKET_NAME = `${getDeterministicBucketName()}-playwright-2`;
const FILE_NAME = 'sample-file.txt';
const SAMPLE_FILE_PATH = fileURLToPath(
  new URL('./sample-file.txt', import.meta.url),
);

test.describe('Bucket: Create, upload, delete', () => {
  test.beforeEach(async ({ dapp }) => {
    await dapp.setup(BUCKETS_PATH);
  });

  test('Bucket: Create, upload, delete', async ({ page, metamask }) => {
    await expect(page.getByTestId('buckets-table')).toBeVisible({
      timeout: 5_000,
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

      const bucketRow = bucketRowLocator(page, TEMPORARY_TEST_BUCKET_NAME);

      await expect(bucketRow).toBeVisible({ timeout: 30_000 });
    });

    await test.step('Upload file', async () => {
      await navigateToBucketList(page);
      await openBucket(page, TEMPORARY_TEST_BUCKET_NAME);

      const uploadButton = page.getByRole('button', { name: /upload/i });
      await expect(uploadButton).toBeVisible();
      await uploadButton.click();

      await page.locator('input[type="file"]').setInputFiles(SAMPLE_FILE_PATH);
      await metamask.approve(() =>
        page.getByText(/Create Storage Request/i).click(),
      );

      await expect(readyFileRowLocator(page, FILE_NAME)).toBeVisible({
        timeout: 1_000 * 60 * 20,
      });
    });

    await test.step('Delete file', async () => {
      const targetFileRow = fileRowLocator(page, FILE_NAME);
      await expect(targetFileRow).toBeVisible();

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

      const bucketRow = bucketRowLocator(page, TEMPORARY_TEST_BUCKET_NAME);
      await expect(bucketRow).toBeVisible();
      await bucketRow.getByTestId('bucket-row-menu-open-button').click();
      await metamask.approve(() =>
        page.getByTestId('bucket-row-menu-delete-button').click(),
      );
      await expect(
        bucketRowLocator(page, TEMPORARY_TEST_BUCKET_NAME),
      ).toHaveCount(0, { timeout: 30_000 });
    });
  });
});
