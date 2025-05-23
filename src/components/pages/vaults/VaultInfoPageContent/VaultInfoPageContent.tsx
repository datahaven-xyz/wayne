import type { JSX } from 'react';

type Props = {
  id: string;
};

export const VaultInfoPageContent = ({ id }: Props): JSX.Element => {
  return <>Here will be vault info for {id}</>;
};
