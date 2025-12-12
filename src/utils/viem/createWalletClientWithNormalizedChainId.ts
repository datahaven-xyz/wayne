import type { Chain, Transport, WalletClient } from 'viem';
import { createWalletClient, toHex } from 'viem';

type Eip1193RequestArgs = { method: string; params?: unknown[] | object };

interface CreateWalletClientWithNormalizedChainIdParams {
  walletClient: WalletClient;
  chain: Chain;
}

/**
 * Some providers (eg Reown/AppKit) can return CAIP chain IDs like "eip155:55931"
 * for `eth_chainId`. viem expects a 0x-prefixed hex string, so we normalize the
 * response by forcing `eth_chainId` to the expected value from `chain.id`.
 */
export function createWalletClientWithNormalizedChainId(
  params: CreateWalletClientWithNormalizedChainIdParams,
): WalletClient {
  const { walletClient, chain } = params;
  const expectedChainIdHex = toHex(chain.id);

  const baseTransport = walletClient.transport as unknown;

  type TransportInstance = {
    request: (args: Eip1193RequestArgs) => Promise<unknown>;
  } & Record<string, unknown>;

  type TransportFactory = (opts: Parameters<Transport>[0]) => TransportInstance;

  const wrappedTransport = ((
    opts: Parameters<Transport>[0],
  ): TransportInstance => {
    const instance =
      typeof baseTransport === 'function'
        ? (baseTransport as unknown as TransportFactory)(opts)
        : (baseTransport as TransportInstance);

    if (!instance || typeof instance.request !== 'function') {
      throw new Error(
        'Wallet transport has no request() (cannot normalize eth_chainId)',
      );
    }

    return {
      ...instance,
      request: async (args: Eip1193RequestArgs): Promise<unknown> => {
        if (args.method === 'eth_chainId') return expectedChainIdHex;
        return await instance.request(args);
      },
    };
  }) as unknown as Transport;

  return createWalletClient({
    account: walletClient.account ?? undefined,
    chain,
    transport: wrappedTransport,
  }) as unknown as WalletClient;
}
