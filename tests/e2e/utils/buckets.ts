import { expect, type Locator, type Page } from '@playwright/test';
import type { MetaMask } from './metamask';

const MAX_BUCKET_NAME_LENGTH = 48;
const DEFAULT_BUCKET_NAME = 'e2e_local';
const FILE_DELETION_TIMEOUT = 120_000;
const BUCKET_TABLE_TIMEOUT = 20_000;

const BRANCH_ENV_VARS = [
  'E2E_BRANCH_NAME',
  'BRANCH_NAME',
  'GITHUB_HEAD_REF',
  'GITHUB_REF_NAME',
] as const;

export const BUCKET_ENV_KEYS = ['E2E_BUCKET_NAME', ...BRANCH_ENV_VARS] as const;

const getFirstDefinedEnv = (keys: readonly string[]): string | undefined => {
  for (const key of keys) {
    const value = process.env[key];
    if (value && value.length > 0) {
      return value;
    }
  }

  return undefined;
};

const getBranchName = (): string | undefined =>
  getFirstDefinedEnv(BRANCH_ENV_VARS);

const buildRemoteBucketName = (branchName: string): string => {
  const combinedName = `e2e_${branchName}`;

  return combinedName.length > MAX_BUCKET_NAME_LENGTH
    ? combinedName.slice(0, MAX_BUCKET_NAME_LENGTH)
    : combinedName;
};

const bucketTableLocator = (page: Page): Locator =>
  page.getByTestId('buckets-table');

export const navigateToBucketList = async (page: Page): Promise<void> => {
  await page.goto('/testnet/buckets');
  await expect(bucketTableLocator(page)).toBeVisible({
    timeout: BUCKET_TABLE_TIMEOUT,
  });
};

export const bucketRowLocator = (page: Page, bucketName: string): Locator =>
  page
    .getByTestId('bucket-row-ready')
    .filter({ has: page.getByText(bucketName, { exact: true }) });

const fileRowsLocator = (page: Page): Locator =>
  page.getByTestId('file-table-row');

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
      ? fileRows.filter({ has: page.getByText(fileName, { exact: true }) })
      : row;

  await row.getByTestId('file-row-menu-open-button').click();
  await page.waitForTimeout(250);

  await metamask.approve(() =>
    page.getByTestId('file-row-menu-delete-button').click(),
  );

  await page.waitForTimeout(200);
  await metamask.approve(async () => {});

  await expect(stableRow).toHaveCount(0, { timeout: FILE_DELETION_TIMEOUT });

  return true;
};

const deleteAllFilesInBucket = async (
  page: Page,
  metamask: MetaMask,
): Promise<void> => {
  const fileTable = page.getByTestId('file-table');
  if (!(await fileTable.isVisible({ timeout: 4000 }))) {
    return;
  }

  const rows = fileRowsLocator(page);
  while (await deleteSingleFileRow(page, metamask, rows)) {
    // continue deleting files until the table is empty
  }

  await expect(rows).toHaveCount(0, { timeout: FILE_DELETION_TIMEOUT });
  await navigateToBucketList(page);
};

export const openBucket = async (
  page: Page,
  bucketName: string,
): Promise<Locator> => {
  await navigateToBucketList(page);
  await page.waitForTimeout(8000);
  await page.reload();

  const bucketRow = bucketRowLocator(page, bucketName);
  await expect(bucketRow).toBeVisible({ timeout: BUCKET_TABLE_TIMEOUT });
  await bucketRow.click();

  return bucketRow;
};

export const getDeterministicBucketName = (): string => {
  const branchName = getBranchName();

  if (!branchName) {
    return DEFAULT_BUCKET_NAME;
  }

  return buildRemoteBucketName(branchName);
};

export const deleteBucketIfExists = async (
  page: Page,
  metamask: MetaMask,
  bucketName = getDeterministicBucketName(),
): Promise<void> => {
  try {
    await navigateToBucketList(page);

    const bucketRow = bucketRowLocator(page, bucketName);
    if ((await bucketRow.count()) === 0) {
      return;
    }

    await bucketRow.click();
    await deleteAllFilesInBucket(page, metamask);

    await navigateToBucketList(page);
    const refreshedBucketRow = bucketRowLocator(page, bucketName);
    if ((await refreshedBucketRow.count()) === 0) {
      return;
    }

    await refreshedBucketRow.getByTestId('bucket-row-menu-open-button').click();

    await metamask.approve(() =>
      page.getByTestId('bucket-row-menu-delete-button').click(),
    );

    await expect(page.getByText(bucketName)).not.toBeVisible({
      timeout: 30000,
    });
  } catch (error) {
    console.warn('Bucket cleanup skipped', error);
  }
};
