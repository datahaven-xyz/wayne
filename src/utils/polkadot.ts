import { ApiPromise, WsProvider } from '@polkadot/api';
import type { Option } from '@polkadot/types';
import type { Codec } from '@polkadot/types/types';
import { types as BundledTypes } from '@storagehub/types-bundle';

import '@storagehub/api-augment';

export async function getPolkadotApi(
  ws: string | string[],
): Promise<ApiPromise> {
  const api = await ApiPromise.create({
    noInitWarn: true,
    provider: new WsProvider(ws),
    typesBundle: BundledTypes,
  });
  await api.isReady;

  return api;
}

/**
 * Safely unwraps a Polkadot Option type.
 * Returns the inner value if Some, undefined if None or null.
 */
export function unwrapOption<T extends Codec>(
  option?: Option<T> | null,
): T | undefined {
  if (!option) {
    return undefined;
  }

  return option.isSome ? option.unwrap() : undefined;
}
