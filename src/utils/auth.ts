'use server';

import { auth } from '@/server/auth';

export async function checkAuthentication(): Promise<boolean> {
  try {
    const session = await auth();

    console.log(
      '\x1b[34m████████████████████▓▓▒▒░ auth.ts:7 ░▒▒▓▓████████████████████\x1b[0m',
    );
    console.log('* session = ');
    console.log(session);
    console.log(
      '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
    );
    return !!session?.address;
  } catch (error) {
    console.error(error);
    return false;
  }
}
