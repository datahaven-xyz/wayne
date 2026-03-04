import { expect, type Locator, type Page } from '@playwright/test';
import type { MetaMask } from './metamask';

const MAX_BUCKET_NAME_LENGTH = 48;
const DEFAULT_BUCKET_NAME = 'e2e_local';
const FILE_DELETION_TIMEOUT = 1_000 * 60 * 20;
const BUCKET_TABLE_TIMEOUT = 20_000;
const FILE_TABLE_TIMEOUT = 10_000;

const TEST_IDS = {
  bucketTable: 'buckets-table',
  bucketRowReady: 'bucket-row-ready',
  fileTable: 'file-table',
  fileRow: 'file-table-row',
} as const;

const BRANCH_ENV_VARS = [
  'E2E_BRANCH_NAME',
  'BRANCH_NAME',
  'GITHUB_HEAD_REF',
  'GITHUB_REF_NAME',
] as const;

export const BUCKET_ENV_KEYS = [...BRANCH_ENV_VARS] as const;

const getFirstDefinedEnv = (keys: readonly string[]): string | undefined =>
  keys
    .map((key) => process.env[key]?.trim())
    .find((value): value is string => Boolean(value && value.length > 0));

const getBranchName = (): string | undefined =>
  getFirstDefinedEnv(BRANCH_ENV_VARS);

const buildRemoteBucketName = (branchName: string): string =>
  `e2e_${branchName}`.slice(0, MAX_BUCKET_NAME_LENGTH);

export const getDeterministicBucketName = (): string => {
  const branchName = getBranchName();

  return branchName ? buildRemoteBucketName(branchName) : DEFAULT_BUCKET_NAME;
};

const bucketTableLocator = (page: Page): Locator =>
  page.getByTestId(TEST_IDS.bucketTable);

export const navigateToBucketList = async (page: Page): Promise<void> => {
  await page.goto('/testnet/buckets');
  await expect(bucketTableLocator(page)).toBeVisible({
    timeout: BUCKET_TABLE_TIMEOUT,
  });
};

export const fileRowLocator = (page: Page, fileName: string): Locator =>
  page
    .locator(
      '[data-testid="file-table-row"][data-file-status="ready"], [data-testid="file-table-row"][data-file-status="inProgress"]',
    )
    .filter({ hasText: fileName });

export const readyFileRowLocator = (page: Page, fileName: string): Locator =>
  page
    .locator('[data-testid="file-table-row"][data-file-status="ready"]')
    .filter({ hasText: fileName });

export const bucketRowLocator = (page: Page, bucketName: string): Locator =>
  page
    .getByTestId(TEST_IDS.bucketRowReady)
    .filter({ has: page.getByText(bucketName, { exact: true }) });

const fileRowsLocator = (page: Page): Locator =>
  page.getByTestId(TEST_IDS.fileRow);

const confirmPendingTransaction = (metamask: MetaMask): Promise<void> =>
  metamask.approve(async () => Promise.resolve());

const getFileNameFromRow = async (row: Locator): Promise<string> => {
  try {
    const firstCellText = await row.locator('td').first().innerText();

    return firstCellText?.split('\n')[0].trim() ?? '';
  } catch (error) {
    console.warn('Failed to read file name during cleanup', error);

    return '';
  }
};

const deleteSingleFileRow = async (
  page: Page,
  metamask: MetaMask,
  fileRows: Locator,
): Promise<boolean> => {
  if ((await fileRows.count()) === 0) {
    return false;
  }

  const row = fileRows.first();
  const fileName = await getFileNameFromRow(row);
  const stableRow =
    fileName.length > 0
      ? fileRows.filter({
          has: page.getByText(fileName, { exact: true }),
        })
      : row;

  await row.getByTestId('file-row-menu-open-button').click();
  await metamask.approve(() =>
    page.getByTestId('file-row-menu-delete-button').click(),
  );

  await confirmPendingTransaction(metamask);

  await expect(stableRow).toHaveCount(0, { timeout: FILE_DELETION_TIMEOUT });

  return true;
};

const waitForFileTable = async (page: Page): Promise<boolean> => {
  try {
    await expect(page.getByTestId(TEST_IDS.fileTable)).toBeVisible({
      timeout: FILE_TABLE_TIMEOUT,
    });

    return true;
  } catch {
    return false;
  }
};

const deleteAllFilesInBucket = async (
  page: Page,
  metamask: MetaMask,
): Promise<void> => {
  if (!(await waitForFileTable(page))) {
    return;
  }

  const rows = fileRowsLocator(page);
  while (await deleteSingleFileRow(page, metamask, rows)) {
    await page.waitForTimeout(200);
  }

  await expect(rows).toHaveCount(0, { timeout: FILE_DELETION_TIMEOUT });
};

const bucketExists = async (page: Page, bucketName: string): Promise<boolean> =>
  (await bucketRowLocator(page, bucketName).count()) > 0;

export const openBucket = async (
  page: Page,
  bucketName: string,
): Promise<Locator> => {
  const bucketRow = bucketRowLocator(page, bucketName);
  await expect(bucketRow).toBeVisible({ timeout: BUCKET_TABLE_TIMEOUT });
  await bucketRow.click();

  return bucketRow;
};

export const deleteBucketIfExists = async (
  page: Page,
  metamask: MetaMask,
  bucketName = getDeterministicBucketName(),
): Promise<void> => {
  try {
    await navigateToBucketList(page);
    if (!(await bucketExists(page, bucketName))) {
      return;
    }

    await openBucket(page, bucketName);
    await deleteAllFilesInBucket(page, metamask);
    await page.waitForTimeout(20_000);

    await navigateToBucketList(page);
    if (!(await bucketExists(page, bucketName))) {
      return;
    }

    const bucketRow = bucketRowLocator(page, bucketName);
    await bucketRow.getByTestId('bucket-row-menu-open-button').click();

    await metamask.approve(() =>
      page.getByTestId('bucket-row-menu-delete-button').click(),
    );

    await expect(bucketRow).toHaveCount(0, { timeout: 30_000 });
  } catch (error) {
    console.warn('Bucket cleanup skipped', error);
  }
};
