import {
  type AppKitNetwork,
  defineChain as defineReownChain,
} from '@reown/appkit/networks';
import { type Chain, defineChain as defineViemChain } from 'viem';
import type { ChainConfig } from '@/config/config.interfaces';

export function createReownChain(chain: ChainConfig): AppKitNetwork {
  return defineReownChain({
    id: chain.id,
    name: chain.name,
    testnet: chain.testnet,
    nativeCurrency: {
      name: chain.asset.getSymbol(),
      symbol: chain.asset.getSymbol(),
      decimals: 18,
    },
    rpcUrls: { default: { http: [chain.http] } },
    chainNamespace: 'eip155',
    caipNetworkId: `eip155:${chain.id}`,
  });
}

export function createViemChain(chain: ChainConfig): Chain {
  return defineViemChain({
    id: chain.id,
    name: chain.name,
    nativeCurrency: {
      name: chain.asset.getSymbol(),
      symbol: chain.asset.getSymbol(),
      decimals: 18,
    },
    rpcUrls: { default: { http: [chain.http] } },
    chainNamespace: 'eip155',
    caipNetworkId: `eip155:${chain.id}`,
    testnet: chain.testnet,
  });
}
