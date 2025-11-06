import { ApiPromise, HttpProvider, WsProvider } from '@polkadot/api';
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

export async function getPolkadotHttpApi(http: string): Promise<ApiPromise> {
  return ApiPromise.create({
    noInitWarn: true,
    throwOnConnect: true,
    provider: new HttpProvider(http),
  });
}
