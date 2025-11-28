import { atomWithStorage } from 'jotai/utils';

export type ProxyAddress = {
  isEnabled: boolean;
  proxiedAddress: string;
};
export const proxiedAddressAtom = atomWithStorage('current-proxied-address', {
  isEnabled: true,
  proxiedAddress: '',
});
