import { Stack, Text } from '@mantine/core';
import type { JSX } from 'react';
import { MainTitle } from '@/components/MainTitle';

// ts-unused-exports:disable-next-line
export const Overview = (): JSX.Element => {
  return (
    <Stack>
      <MainTitle title="Overview" tooltip="Overview" />
      <Text>
        DataHaven is a decentralized, AI-first data storage protocol built for
        secure, tamper-proof, and censorship-resistant management of both human
        and AI data, designed to support the next wave of digital transformation
        across Web3, AI, and real world asset (RWA) verticals. Its core features
        include cryptographic integrity, programmability, interoperability with
        Ethereum via EigenLayer's restaking framework, and native EVM
        compatibility, establishing it as a foundation for verifiable AI agents,
        federated learning, and decentralized data marketplaces.
      </Text>
    </Stack>
  );
};
