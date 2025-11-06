import { toBigInt } from '@moonbeam-network/xcm-utils';
import { CHAIN_CONFIGS } from '@/config/chains.config';
import type { ChainKey } from '@/config/config.constants';
import { getPolkadotHttpApi } from '@/utils/polkadot';

// Get command line arguments
const [chainKey, walletAddress, minBalance] = process.argv.slice(2);

if (!chainKey || !walletAddress || !minBalance) {
  console.error(
    'Usage: bun run scripts/checkBalance.ts <chain-key> <wallet-address> <minimum-balance> [--relay]',
  );
  process.exit(1);
}

// Run the check
checkBalance(chainKey, walletAddress, Number.parseFloat(minBalance))
  .then((hasEnoughBalance) => {
    console.log(hasEnoughBalance);
    process.exit(hasEnoughBalance ? 0 : 1);
  })
  .catch((error) => {
    console.error('Script failed:', error);
    process.exit(1);
  });

async function checkBalance(
  chainKey: string,
  walletAddress: string,
  minimumBalance: number,
): Promise<boolean> {
  try {
    const config = CHAIN_CONFIGS.get(chainKey as ChainKey);

    if (!config) {
      throw new Error('Chain configuration not found');
    }

    const api = await getPolkadotHttpApi(config.http);

    // Get chain decimals
    const decimals = api.registry.chainDecimals[0];

    // Convert minimum balance to chain units
    const minBalanceInChainUnits = toBigInt(minimumBalance, decimals);

    // Get account info
    const accountInfo = await api.query.system.account(walletAddress);

    // Get free balance
    const freeBalance = accountInfo.data.free.toBigInt();

    // Compare balances
    return freeBalance >= minBalanceInChainUnits;
  } catch (error) {
    console.error('Error checking balance:', error);
    return false;
  }
}
