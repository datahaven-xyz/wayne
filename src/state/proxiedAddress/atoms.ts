import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export const proxiedAddressAtom = atomWithStorage('current-proxied-address', {
  isEnabled: true,
  proxiedAddress: '',
});

export const enableProxiedAddressAtom = atom(null, (_get, set) => {
  set(proxiedAddressAtom, (prev) => ({ ...prev, isEnabled: true }));
});

export const disableProxiedAddressAtom = atom(null, (_get, set) => {
  set(proxiedAddressAtom, (prev) => ({ ...prev, isEnabled: false }));
});

export const toggleProxiedAddressAtom = atom(null, (_get, set) => {
  set(proxiedAddressAtom, (prev) => ({ ...prev, isEnabled: !prev.isEnabled }));
});

export const setProxiedAddressAtom = atom(
  null,
  (_get, set, address: string) => {
    set(proxiedAddressAtom, {
      isEnabled: true,
      proxiedAddress: address,
    });
  },
);
