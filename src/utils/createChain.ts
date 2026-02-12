import {
  type AppKitNetwork,
  defineChain as defineReownChain,
} from '@reown/appkit/networks';
import { type Chain, defineChain as defineViemChain } from 'viem';
import type { ChainConfig } from '@/config/config.interfaces';

// const projectId = env.NEXT_PUBLIC_REOWN_PROJECT_ID;

// Disable Reown RPC for these chains
// Need to disable for now for testnet too because of the 429 error
// const REOWN_RPC_BLACKLIST = [
//   ChainKey.LOCAL,
//   ChainKey.STAGENET,
//   ChainKey.TESTNET, // fixed from "@reown/appkit": "1.8.18"
// ];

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

// function createDefaultWalletConnectRpcUrl(chain: ChainConfig) {
//   if (REOWN_RPC_BLACKLIST.includes(chain.key)) {
//     return {
//       http: [chain.http],
//     };
//   }
//   return {
//     http: [
//       `https://rpc.walletconnect.org/v1/?chainId=eip155:${chain.id}&projectId=${projectId}`,
//     ],
//   };
// }

export function createReownChain(chain: ChainConfig): AppKitNetwork {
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
