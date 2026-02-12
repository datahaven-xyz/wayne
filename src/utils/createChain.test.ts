import { describe, expect, it } from 'vitest';
import { getChainConfig } from '@/config/chains.config';
import { ChainKey } from '@/config/config.constants';
//import { env } from '@/env.mjs';
import { createReownChain, createViemChain } from '@/utils/createChain';

describe('createChain', () => {
  it('creates a viem chain for testnet with WalletConnect default RPC', () => {
    const testnetConfig = getChainConfig(ChainKey.TESTNET);
    const viemChain = createViemChain(testnetConfig);

    expect(viemChain.id).toBe(testnetConfig.id);
    expect(viemChain.testnet).toBe(true);

    expect(viemChain.rpcUrls.default.http).toEqual([testnetConfig.http]);
    expect(viemChain.rpcUrls.default.webSocket).toEqual([testnetConfig.ws]);
    expect(viemChain.blockExplorers?.default?.name).toBe(
      testnetConfig.explorer?.name,
    );
    expect(viemChain.blockExplorers?.default?.url).toBe(
      testnetConfig.explorer?.url,
    );
  });

  it('creates a viem chain for stagenet using its native RPC as default', () => {
    const stagenetConfig = getChainConfig(ChainKey.STAGENET);
    const viemChain = createViemChain(stagenetConfig);

    expect(viemChain.id).toBe(stagenetConfig.id);
    expect(viemChain.testnet).toBe(true);
    expect(viemChain.rpcUrls.default.http).toEqual([stagenetConfig.http]);
    expect(viemChain.rpcUrls.public.http).toEqual([stagenetConfig.http]);
    expect(viemChain.blockExplorers).toBeUndefined();
  });

  it('creates a Reown chain for stagenet with WalletConnect and public RPCs', () => {
    const stagenetConfig = getChainConfig(ChainKey.STAGENET);
    const reownChain = createReownChain(stagenetConfig);

    expect(reownChain.id).toBe(stagenetConfig.id);
    expect(reownChain.testnet).toBe(true);
    expect(reownChain.rpcUrls.default.http[0]).toBe(
      'https://services.datahaven-dev.network/stagenet',
    );
    expect(reownChain.rpcUrls.public.http).toEqual([stagenetConfig.http]);
    expect(reownChain.blockExplorers).toBeUndefined();
  });
});
