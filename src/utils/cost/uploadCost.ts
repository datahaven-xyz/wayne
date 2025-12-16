const BYTES_PER_GIB = 1024n * 1024n * 1024n; // 1073741824 bytes = 1 GiB
const SECONDS_PER_DAY = 86400n; // 86400 seconds = 1 day

function ceilDiv(numerator: bigint, denominator: bigint): bigint {
  if (denominator === 0n) {
    throw new Error('Denominator must be greater than zero');
  }
  if (numerator === 0n) {
    return 0n;
  }
  return (numerator + denominator - 1n) / denominator;
}

function toNonNegativeBigInt(value: number | bigint, name: string): bigint {
  if (typeof value === 'bigint') {
    if (value < 0n) {
      throw new Error(`${name} must be a non-negative integer`);
    }
    return value;
  }

  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    throw new Error(`${name} must be a finite integer`);
  }
  if (value < 0) {
    throw new Error(`${name} must be a non-negative integer`);
  }
  if (!Number.isSafeInteger(value)) {
    throw new Error(`${name} must be a safe integer`);
  }
  return BigInt(value);
}

export function getBlocksForDays(
  days: number,
  blockTimeSeconds: number,
): bigint {
  if (!Number.isFinite(days) || !Number.isInteger(days) || days <= 0) {
    throw new Error('days must be a positive integer');
  }
  if (
    !Number.isFinite(blockTimeSeconds) ||
    !Number.isInteger(blockTimeSeconds) ||
    blockTimeSeconds <= 0
  ) {
    throw new Error('blockTimeSeconds must be a positive integer');
  }

  const seconds = BigInt(days) * SECONDS_PER_DAY;
  return ceilDiv(seconds, BigInt(blockTimeSeconds));
}

export interface UploadCostPeriods {
  cost1d: bigint;
  cost7d: bigint;
  cost30d: bigint;
}

export interface CalculateUploadCostParams {
  fileSizeBytes: number | bigint;
  pricePerGbPerBlock: number | bigint;
  blockTimeSeconds: number;
}

function calculateCostForDays(
  params: CalculateUploadCostParams,
  days: number,
): bigint {
  const fileSizeBytes = toNonNegativeBigInt(
    params.fileSizeBytes,
    'fileSizeBytes',
  );
  const pricePerGbPerBlock = toNonNegativeBigInt(
    params.pricePerGbPerBlock,
    'pricePerGbPerBlock',
  );

  if (fileSizeBytes === 0n || pricePerGbPerBlock === 0n) {
    return 0n;
  }

  const blocks = getBlocksForDays(days, params.blockTimeSeconds);
  const numerator = fileSizeBytes * pricePerGbPerBlock * blocks;
  return ceilDiv(numerator, BYTES_PER_GIB);
}

export function calculateUploadCost(
  params: CalculateUploadCostParams,
): UploadCostPeriods {
  return {
    cost1d: calculateCostForDays(params, 1),
    cost7d: calculateCostForDays(params, 7),
    cost30d: calculateCostForDays(params, 30),
  };
}
