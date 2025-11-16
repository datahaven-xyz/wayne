export function readSeed(): string {
  const mnemonic = process.env.E2E_TEST_SEED_PHRASE;
  if (!mnemonic) {
    throw new Error('E2E_TEST_SEED_PHRASE env var (mnemonic) is required');
  }
  return mnemonic;
}
