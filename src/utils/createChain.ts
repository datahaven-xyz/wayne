import {
  type AppKitNetwork,
  datahavenTestnet as datahavenTestnetReown,
  defineChain as defineReownChain,
} from '@reown/appkit/networks';
import { type Chain, defineChain as defineViemChain } from 'viem';
import { datahavenTestnet as datahavenTestnetViem } from 'viem/chains';
import { ChainKey } from '@/config/config.constants';
import type { ChainConfig } from '@/config/config.interfaces';

const existingReownChains = new Map<ChainKey, AppKitNetwork>([
  [ChainKey.TESTNET, datahavenTestnetReown],
]);

const existingViemChains = new Map<ChainKey, Chain>([
  [ChainKey.TESTNET, datahavenTestnetViem],
]);

function createBlockExplorers(chain: ChainConfig) {
  return chain.explorer
    ? {
        default: {
          name: chain.explorer.name,
          url: chain.explorer.url,
        },
      }
    : undefined;
}

export function createReownChain(chain: ChainConfig): AppKitNetwork {
  if (existingReownChains.has(chain.key)) {
    return existingReownChains.get(chain.key)!;
  }

  const chainConfig = {
    id: chain.id,
    name: chain.name,
    testnet: chain.testnet,
    nativeCurrency: {
      name: chain.asset.getSymbol(),
      symbol: chain.asset.getSymbol(),
      decimals: 18,
    },
    rpcUrls: {
      default: {
        http: [chain.http],
      },
      public: {
        http: [chain.http],
      },
    },
    chainNamespace: 'eip155' as const,
    caipNetworkId: `eip155:${chain.id}` as const,
    blockExplorers: createBlockExplorers(chain),
  };

  return defineReownChain(chainConfig);
}

export function createViemChain(chain: ChainConfig): Chain {
  if (existingViemChains.has(chain.key)) {
    return existingViemChains.get(chain.key)!;
  }

  return defineViemChain({
    id: chain.id,
    name: chain.name,
    nativeCurrency: {
      name: chain.asset.getSymbol(),
      symbol: chain.asset.getSymbol(),
      decimals: 18,
    },
    rpcUrls: {
      default: {
        http: [chain.http],
      },
      public: {
        http: [chain.http],
      },
    },
    chainNamespace: 'eip155',
    caipNetworkId: `eip155:${chain.id}`,
    testnet: chain.testnet,
    blockExplorers: createBlockExplorers(chain),
  });
}
