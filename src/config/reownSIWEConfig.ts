import type {
  SIWECreateMessageArgs,
  SIWESession,
  SIWEVerifyMessageArgs,
} from '@reown/appkit-siwe';
import { createSIWEConfig } from '@reown/appkit-siwe';
import { getSession, signOut } from 'next-auth/react';
import { reownNetworkIDs } from '@/config/reownWagmiConfig';
import { getNonce, verify } from '@/shared/services/MspAuth/MspAuth';

export const siweConfig = createSIWEConfig({
  getMessageParams: async () => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ getMessageParams ░▒▒▓▓████████████████████\x1b[0m',
    );

    // here we don't know what is the chainId and address

    return {
      domain: typeof window !== 'undefined' ? window.location.host : '',
      uri: typeof window !== 'undefined' ? window.location.origin : '',
      chains: reownNetworkIDs,
      statement: 'Please sign with your account',
    };
  },
  createMessage: ({ address, nonce, ...args }: SIWECreateMessageArgs) => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ createMessage ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* address = ');
    console.log(address);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:30 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* args = ');
    console.log(args);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:44 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* nonce = ');
    console.log(nonce);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    return JSON.stringify(nonce);

    // ! here should form the message for a USER
    // const message = formatMessage(args, address);

    // console.log(
    //   '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:46 ░▒▒▓▓████████████████████\x1b[0m',
    // );
    // console.log('* message = ');
    // console.log(message);
    // console.log(
    //   '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    // );
    // return message;
  },
  getNonce: async (address?: string) => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ getNonce ░▒▒▓▓████████████████████\x1b[0m',
    );

    if (!address) {
      throw new Error('Address is required!');
    }

    // ! need to find a way to get the chainId
    const nonce = await getNonce(address, 1289);

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:68 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* _nonce = ');
    console.log(nonce);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    if (!nonce) {
      throw new Error('Failed to get nonce!');
    }

    return JSON.stringify(nonce);

    // const nonceReown = await getCsrfToken();
    // if (!nonceReown) {
    //   throw new Error('Failed to get nonce!');
    // }

    // return nonceReown;
  },
  getSession: async () => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ getSession ░▒▒▓▓████████████████████\x1b[0m',
    );
    const session = await getSession();
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:37 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* session = ');
    console.log(session);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );

    // ! session contains
    //   {
    //     "user": {},
    //     "expires": "2025-07-10T12:19:42.009Z",
    //     "address": "0xF1B49713122c5937a9AE0fe9DF809D5BBB9C595C",
    //     "chainId": 1
    // }
    if (!session) {
      return null;
    }

    // Validate address and chainId types
    if (
      typeof session.address !== 'string' ||
      typeof session.chainId !== 'number'
    ) {
      return null;
    }

    return {
      address: session.address,
      chainId: session.chainId,
    } satisfies SIWESession;
  },
  verifyMessage: async ({ message, signature }: SIWEVerifyMessageArgs) => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ verifyMessage ░▒▒▓▓████████████████████\x1b[0m',
    );

    // ! here should be request to verify message
    try {
      const success = await verify(message, signature);

      console.log(
        '\x1b[34m████████████████████▓▓▒▒░ reownSIWEConfig.ts:148 ░▒▒▓▓████████████████████\x1b[0m',
      );
      console.log('* success = ');
      console.log(success);
      console.log(
        '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
      );

      return Boolean(success);
    } catch (_error) {
      return false;
    }
    // try {
    //   const success = await signIn('credentials', {
    //     message,
    //     redirect: false,
    //     signature,
    //     callbackUrl: '/protected',
    //   });

    //   return Boolean(success?.ok);
    // } catch (_error) {
    //   return false;
    // }
  },
  signOut: async () => {
    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ signOut ░▒▒▓▓████████████████████\x1b[0m',
    );
    try {
      await signOut({
        redirect: false,
      });

      return true;
    } catch (_error) {
      return false;
    }
  },
});
