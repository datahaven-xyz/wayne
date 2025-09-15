import { createSIWEConfig } from '@reown/appkit-siwe';
import { getSession, signIn, signOut } from 'next-auth/react';
import { reownNetworkIDs } from '@/config/reownWagmiConfig';
import { mspService } from '@/services/dhSdkService';

let lastKnownSession: { address: string; chainId: number } | null = null;

export const siweConfig = createSIWEConfig({
  getMessageParams: async () => ({
    domain: typeof window !== 'undefined' ? window.location.host : '',
    uri: typeof window !== 'undefined' ? window.location.origin : '',
    chains: reownNetworkIDs,
    statement: undefined,
  }),

  createMessage: ({ address, ...args }) => {
    const mspNonceResponse = JSON.parse(args.nonce);

    // https://docs.login.xyz/general-information/siwe-overview/eip-4361
    return mspNonceResponse.message;
  },

  getNonce: async (address?: string) => {
    if (!address) {
      throw new Error('Address is required!');
    }

    try {
      // Temporary fixed chain id; replace when chain selection is wired
      const chainId = 1289;
      const client = await mspService.createMockClient();
      const mspNonceResponse = await mspService.getNonce(
        client,
        address,
        chainId,
      );

      return JSON.stringify(mspNonceResponse);
    } catch (error) {
      console.error('Failed to fetch nonce from MSP API:', error);
      throw new Error('Failed to get authentication nonce from MSP');
    }
  },

  getSession: async () => {
    try {
      // Retry a few times to allow NextAuth to hydrate on reload
      let session = await getSession();
      if (!session?.address) {
        for (let attempt = 0; attempt < 8; attempt++) {
          await new Promise((r) => setTimeout(r, 125));
          session = await getSession();
          if (session?.address) {
            break;
          }
        }
      }

      console.log('SIWE getSession called, session:', session);

      // Check if we have a valid session with the required fields
      if (
        session?.address &&
        session.address !== '' &&
        typeof session.address === 'string'
      ) {
        const chainId =
          typeof session.chainId === 'number' && !Number.isNaN(session.chainId)
            ? session.chainId
            : reownNetworkIDs[0] || 1;
        const current = {
          address: session.address,
          chainId,
        };
        lastKnownSession = current;
        return current;
      }

      if (lastKnownSession?.address) {
        console.log('Returning lastKnownSession to avoid re-prompt on reload');
        return lastKnownSession;
      }

      console.log('No valid session found, returning null');
      return null;
    } catch (error) {
      console.error('Error in SIWE getSession:', error);
      if (lastKnownSession?.address) {
        console.log('Returning lastKnownSession after error');
        return lastKnownSession;
      }
      return null;
    }
  },

  verifyMessage: async ({ message, signature }) => {
    try {
      console.log('SIWE verifyMessage called with:', { message, signature });

      // Use NextAuth signIn to verify the message and create a session
      const result = await signIn('credentials', {
        message,
        signature,
        redirect: false,
      });

      console.log('SIWE signIn result:', result);

      return result?.ok === true;
    } catch (error) {
      console.error('SIWE Signature verification failed:', error);
      return false;
    }
  },

  signOut: async () => {
    try {
      console.log('SIWE signOut called');
      await signOut({ redirect: false });
      return true;
    } catch (error) {
      console.error('SIWE Sign out failed:', error);
      return false;
    }
  },
});
