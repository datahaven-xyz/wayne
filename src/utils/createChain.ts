import {
  type AppKitNetwork,
  datahavenTestnet,
  defineChain as defineReownChain,
} from '@reown/appkit/networks';
import { type Chain, defineChain as defineViemChain } from 'viem';
import { ChainKey } from '@/config/config.constants';
import type { ChainConfig } from '@/config/config.interfaces';
import { env } from '@/env.mjs';

const projectId = env.NEXT_PUBLIC_REOWN_PROJECT_ID;

// Disable Reown RPC for these chains
// Need to disable for now for testnet too because of the 429 error
const REOWN_RPC_BLACKLIST: ChainKey[] = [
  ChainKey.LOCAL,
  ChainKey.STAGENET,
  // ChainKey.TESTNET,
];

const REOWN_CHAINS = {
  [ChainKey.TESTNET]: datahavenTestnet,
} as const;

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

function createDefaultWalletConnectRpcUrl(chain: ChainConfig) {
  if (REOWN_RPC_BLACKLIST.includes(chain.key)) {
    return {
      http: [chain.http],
    };
  }
  return {
    http: [
      `https://rpc.walletconnect.org/v1/?chainId=eip155:${chain.id}&projectId=${projectId}`,
    ],
  };
}

export function createReownChain(chain: ChainConfig): AppKitNetwork {
  if (REOWN_CHAINS[chain.key as keyof typeof REOWN_CHAINS]) {
    return REOWN_CHAINS[chain.key as keyof typeof REOWN_CHAINS];
  }

  return defineReownChain({
    id: chain.id,
    name: chain.name,
    testnet: chain.testnet,
    nativeCurrency: {
      name: chain.asset.getSymbol(),
      symbol: chain.asset.getSymbol(),
      decimals: 18,
    },
    rpcUrls: {
      default: createDefaultWalletConnectRpcUrl(chain),
      public: {
        http: [chain.http],
      },
    },
    chainNamespace: 'eip155',
    caipNetworkId: `eip155:${chain.id}`,
    blockExplorers: createBlockExplorers(chain),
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
    rpcUrls: {
      default: createDefaultWalletConnectRpcUrl(chain),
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
