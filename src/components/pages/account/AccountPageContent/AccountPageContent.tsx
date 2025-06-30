'use client';

import { Tabs } from '@mantine/core';
import { IconKey, IconShield, IconWallet } from '@tabler/icons-react';
import type { JSX } from 'react';
import { ApiKeys } from '@/components/pages/account/ApiKeys';
import { Security } from '@/components/pages/account/Security';
import { Subscription } from '@/components/pages/account/Subscription';

export const AccountPageContent = (): JSX.Element => {
  return (
    <Tabs defaultValue="subscription">
      <Tabs.List>
        <Tabs.Tab value="subscription" leftSection={<IconWallet />}>
          Subscription
        </Tabs.Tab>
        <Tabs.Tab value="security" leftSection={<IconShield />}>
          Security
        </Tabs.Tab>
        <Tabs.Tab value="api-keys" leftSection={<IconKey />}>
          API Keys
        </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="subscription">
        <Subscription />
      </Tabs.Panel>

      <Tabs.Panel value="security">
        <Security />
      </Tabs.Panel>

      <Tabs.Panel value="api-keys">
        <ApiKeys />
      </Tabs.Panel>
    </Tabs>
  );
};
