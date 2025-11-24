import { fileURLToPath } from 'node:url';
import { expect, test } from './utils/fixtures';

const TEMPORARY_TEST_BUCKET_NAME = `test-bucket-${Math.random().toString(36).substring(2, 8)}`;
const PREDEFINED_BUCKET_NAME = 'my-fancy-predefined-bucket';
const FILE_NAME = 'sample-file.txt';

test.describe('Buckets', async () => {
  test('Buckets', async ({ page, dapp, metamask }) => {
    await test.step('set up', async () => {
      await dapp.setup('/testnet/buckets');
    });

    await test.step('Predefined bucket lists three files', async () => {
      await page.waitForTimeout(1000);
      const bucketRow = page
        .getByTestId('buckets-table')
        .getByRole('row')
        .filter({ has: page.getByText(PREDEFINED_BUCKET_NAME) });
      await expect(bucketRow).toBeVisible();
      await bucketRow.click();
      // Wait for the file table to appear
      await expect(page.getByTestId('file-table')).toBeVisible({
        timeout: 10000,
      });

      const files = page.getByTestId('file-table-row');
      await expect(files).toHaveCount(3);

      // Verify first file: bleach second.gif
      const file1Row = page
        .getByTestId('file-table-row')
        .filter({ hasText: 'bleach second.gif' });
      await expect(file1Row).toBeVisible();
      await expect(file1Row.getByText('Ready')).toBeVisible();
      await expect(file1Row.getByText('32 kB')).toBeVisible();
      await expect(file1Row.getByText(/3f3772d.*43616cb/)).toBeVisible();

      // Verify second file: mooonbeam-logo-full.png
      const file2Row = page
        .getByTestId('file-table-row')
        .filter({ hasText: 'mooonbeam-logo-full.png' });
      await expect(file2Row).toBeVisible();
      await expect(file2Row.getByText('Ready')).toBeVisible();
      await expect(file2Row.getByText('126.2 kB')).toBeVisible();
      await expect(file2Row.getByText(/d2f45f1.*86b9dbb/)).toBeVisible();

      // Verify third file: orihime-bleach.gif
      const file3Row = page
        .getByTestId('file-table-row')
        .filter({ hasText: 'orihime-bleach.gif' });
      await expect(file3Row).toBeVisible();
      await expect(file3Row.getByText('Ready')).toBeVisible();
      await expect(file3Row.getByText('1.7 MB')).toBeVisible();
      await expect(file3Row.getByText(/fda5550.*d675531/)).toBeVisible();
    });

    await test.step('Create new bucket', async () => {
      await page.goto('/testnet/buckets');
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

    await test.step('Upload file', async () => {
      await page.waitForTimeout(9000);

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

    await test.step('Delete file', async () => {
      await page.waitForTimeout(10000);

      const targetFileRow = page
        .getByTestId('file-table-row')
        .filter({ hasText: FILE_NAME });
      await expect(targetFileRow).toBeVisible();

      await targetFileRow.getByTestId('file-row-menu-open-button').click();

      await page.waitForTimeout(1000);
      await metamask.approve(() =>
        page.getByTestId('file-row-menu-delete-button').click(),
      );
      await page.waitForTimeout(200);

      await metamask.approve(async () => {});

      await page.waitForTimeout(20000);
      await expect(
        page
          .getByTestId('file-table-row')
          .filter({ hasText: /deletion in progress/i }),
      ).toBeVisible();
    });

    await test.step('Delete bucket', async () => {
      await page.waitForTimeout(10000);
      page.goto('/testnet/buckets');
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
      await expect(
        page.getByText(TEMPORARY_TEST_BUCKET_NAME),
      ).not.toBeVisible();
    });
  });
});
