import { DefaultSIWX } from '@reown/appkit-siwx';
import { SiwxMspMessenger } from './SiwxMspMessenger';
import { SiwxMspVerifier } from './SiwxMspVerifier';

export const siwx = new DefaultSIWX({
  messenger: new SiwxMspMessenger(),
  verifiers: [new SiwxMspVerifier()],
});
