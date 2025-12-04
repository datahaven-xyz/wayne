import { expect, test } from './utils/fixtures';

const PREDEFINED_BUCKET_NAME = 'my-fancy-predefined-bucket';

test.describe('Bucket files', async () => {
  test('Bucket files', async ({ page, dapp }) => {
    await test.step('set up', async () => {
      await dapp.setup('/testnet/buckets');
    });

    await test.step('Predefined bucket lists three files', async () => {
      await expect(page.getByTestId('buckets-table')).toBeVisible({
        timeout: 5000,
      });

      const bucketRow = page
        .getByTestId('bucket-row-ready')
        .filter({ hasText: PREDEFINED_BUCKET_NAME });
      await expect(bucketRow).toBeVisible({ timeout: 20_000 });
      await bucketRow.click();

      await expect(page.getByTestId('file-table')).toBeVisible({
        timeout: 10000,
      });

      const stableFileSelector =
        '[data-testid="file-table-row"][data-file-status="ready"], [data-testid="file-table-row"][data-file-status="inProgress"]';
      const stableFiles = page.locator(stableFileSelector);
      await expect(stableFiles).toHaveCount(3, { timeout: 20_000 });

      const statusLabelMatcher = /Ready|In Progress/i;

      // Verify first file: bleach second.gif
      const file1Row = stableFiles.filter({ hasText: 'bleach second.gif' });
      await expect(file1Row).toBeVisible();
      await expect(file1Row.getByText(statusLabelMatcher)).toBeVisible();
      await expect(file1Row.getByText('32 kB')).toBeVisible();
      await expect(file1Row.getByText(/3f3772d.*43616cb/)).toBeVisible();

      // Verify second file: mooonbeam-logo-full.png
      const file2Row = stableFiles.filter({
        hasText: 'mooonbeam-logo-full.png',
      });
      await expect(file2Row).toBeVisible();
      await expect(file2Row.getByText(statusLabelMatcher)).toBeVisible();
      await expect(file2Row.getByText('126.2 kB')).toBeVisible();
      await expect(file2Row.getByText(/d2f45f1.*86b9dbb/)).toBeVisible();

      // Verify third file: orihime-bleach.gif
      const file3Row = stableFiles.filter({
        hasText: 'orihime-bleach.gif',
      });
      await expect(file3Row).toBeVisible();
      await expect(file3Row.getByText(statusLabelMatcher)).toBeVisible();

      await expect(file3Row.getByText('1.7 MB')).toBeVisible();
      await expect(file3Row.getByText(/fda5550.*d675531/)).toBeVisible();
    });
  });
});
