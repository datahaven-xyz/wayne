'use client';

import { useSession } from 'next-auth/react';
import type { JSX } from 'react';

export const ShowTokenFromHook = (): JSX.Element => {
  const { data: session } = useSession();

  console.log('* session = ');
  console.log(session);

  return (
    <div>
      <h1>Session info on the client</h1>
      <p>Token: {session?.mspToken}</p>
      <p>Address: {session?.address}</p>
      <p>Chain ID: {session?.chainId}</p>
    </div>
  );
};
