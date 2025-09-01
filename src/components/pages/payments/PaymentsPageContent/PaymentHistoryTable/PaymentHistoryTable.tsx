'use client';

import {
  ActionIcon,
  Card,
  Divider,
  Group,
  Menu,
  Table,
  Tabs,
  Text,
  VisuallyHidden,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import {
  IconBell,
  IconDotsVertical,
  IconExternalLink,
  IconFileDescription,
} from '@tabler/icons-react';
import { useMemo, useState } from 'react';

type Txn = {
  id: string;
  date: string | Date;
  type: 'Storage fee' | 'Bandwidth fee' | 'Other fee' | 'Credit';
  amount: number;
  tokenSymbol?: string;
  link?: string;
  category?: 'summary' | 'storage' | 'bandwidth' | 'other' | 'credits';
};

type HistorySectionProps = {
  title?: string;
  start?: Date | null;
  end?: Date | null;
  onRangeChange?: (start: Date | null, end: Date | null) => void;
  data?: Txn[];
  timeZone?: string;
  accentColor?: string;
  panelBg?: string;
  dividerColor?: string;
};

const fmtDateTime = (d: Date, tz?: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short',
    timeZone: tz,
  }).format(d);

const toDate = (v: string | Date) => (v instanceof Date ? v : new Date(v));
const startOfDay = (d: Date) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};
const endOfDay = (d: Date) => {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
};

const DEFAULT_DATA: Txn[] = [
  {
    id: '1',
    date: '2024-08-13T20:13:00-04:00',
    type: 'Storage fee',
    amount: -0.48,
    tokenSymbol: '$HAVE',
    category: 'summary',
  },
  {
    id: '2',
    date: '2024-07-23T22:01:00-04:00',
    type: 'Credit',
    amount: 0.5,
    tokenSymbol: '$HAVE',
    link: 'https://example.com/tx/2',
    category: 'credits',
  },
  {
    id: '3',
    date: '2024-07-23T22:01:00-04:00',
    type: 'Storage fee',
    amount: -0.18,
    tokenSymbol: '$HAVE',
    category: 'storage',
  },
];

export function PaymentHistoryTable({
  title = 'History',
  start = null,
  end = null,
  onRangeChange,
  data = DEFAULT_DATA,
  timeZone,
  accentColor = 'var(--mantine-color-other-dhLightGreen)',
  dividerColor = 'var(--mantine-color-other-dhBeige)',
}: HistorySectionProps) {
  const [tab, setTab] = useState<string>('summary');
  const [from, setFrom] = useState<Date | null>(start);
  const [to, setTo] = useState<Date | null>(end);

  const filtered = useMemo(() => {
    let rows = data;
    if (tab === 'storage')
      rows = data.filter(
        (r) => r.category === 'storage' || r.type === 'Storage fee',
      );
    else if (tab === 'bandwidth')
      rows = data.filter(
        (r) => r.category === 'bandwidth' || r.type === 'Bandwidth fee',
      );
    else if (tab === 'other')
      rows = data.filter(
        (r) => r.category === 'other' || r.type === 'Other fee',
      );
    else if (tab === 'credits')
      rows = data.filter(
        (r) => r.category === 'credits' || r.type === 'Credit',
      );

    if (from) rows = rows.filter((r) => toDate(r.date) >= startOfDay(from));
    if (to) rows = rows.filter((r) => toDate(r.date) <= endOfDay(to));

    return rows.sort(
      (a, b) => toDate(b.date).getTime() - toDate(a.date).getTime(),
    );
  }, [data, tab, from, to]);

  const handleStart = (d: Date | null) => {
    setFrom(d);
    onRangeChange?.(d, to);
  };
  const handleEnd = (d: Date | null) => {
    setTo(d);
    onRangeChange?.(from, d);
  };

  return (
    <Card p="xl" radius="xl" role="region" aria-label="History">
      <Group justify="space-between" align="start" mb="md">
        <Text fz={40} fw={600} style={{ fontFamily: 'RB Kreol Text, inherit' }}>
          {title}
        </Text>
        <Group wrap="nowrap">
          <DatePickerInput
            label="Start Date"
            placeholder="MM/DD/YYYY"
            value={from}
            onChange={(a) => handleStart(new Date(a ?? 0))}
            radius="md"
            size="md"
            styles={{ input: { width: 200 } }}
          />
          <DatePickerInput
            label="End Date"
            placeholder="MM/DD/YYYY"
            value={to}
            onChange={(a) => handleEnd(new Date(a || 0))}
            radius="md"
            size="md"
            styles={{ input: { width: 200 } }}
          />
        </Group>
      </Group>

      <Group mb="lg" gap="sm">
        <IconBell size={22} />
        <Text>This is a test environment – transactions not real.</Text>
      </Group>

      <Tabs
        value={tab}
        onChange={(v) => setTab(v || 'summary')}
        variant="unstyled"
        styles={{
          list: {
            borderBottom: '1px solid var(--mantine-color-default-border)',
          },
          tab: {
            paddingInline: 12,
            paddingBlock: 10,
            borderBottom: '3px solid transparent',
            borderRadius: 0,
            '&[data-active]': { borderColor: accentColor },
          },
          panel: { padding: 0 },
        }}
      >
        <Tabs.List mb="xs">
          <Tabs.Tab value="summary">Summary</Tabs.Tab>
          <Tabs.Tab value="storage">Storage</Tabs.Tab>
          <Tabs.Tab value="bandwidth">Bandwidth</Tabs.Tab>
          <Tabs.Tab value="other">Other fees</Tabs.Tab>
          <Tabs.Tab value="credits">Credits</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value={tab}>
          <Table
            verticalSpacing="lg"
            highlightOnHover={false}
            withRowBorders={false}
            w="100%"
          >
            <Table.Thead>
              <Table.Tr style={{ borderBottom: `1px solid ${dividerColor}` }}>
                <Table.Th w={300} scope="col">
                  Date
                </Table.Th>
                <Table.Th w={300} scope="col">
                  Type
                </Table.Th>
                <Table.Th w={200} scope="col" style={{ textAlign: 'right' }}>
                  Amount
                </Table.Th>
                <Table.Th w={64} scope="col">
                  <VisuallyHidden>Actions</VisuallyHidden>
                </Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {filtered.map((r, idx) => {
                const amount = `${r.amount > 0 ? '+' : ''}${r.amount.toFixed(2)} ${r.tokenSymbol ?? '$HAVE'}`;
                const notLast = idx < filtered.length - 1;
                return (
                  <>
                    <Table.Tr key={r.id}>
                      <Table.Td w={300}>
                        <Group gap={6}>
                          <Text>{fmtDateTime(toDate(r.date), timeZone)}</Text>
                          {r.link && (
                            <ActionIcon
                              size="sm"
                              variant="subtle"
                              component="a"
                              href={r.link}
                              target="_blank"
                              aria-label="Open transaction"
                            >
                              <IconExternalLink size={16} />
                            </ActionIcon>
                          )}
                        </Group>
                      </Table.Td>

                      <Table.Td w={300}>
                        <Text>{r.type}</Text>
                      </Table.Td>
                      <Table.Td w={200}>
                        <Text ta="right">{amount}</Text>
                      </Table.Td>

                      <Table.Td w={64}>
                        <Group justify="end" gap="xs">
                          <ActionIcon
                            variant="subtle"
                            aria-label="View receipt"
                          >
                            <IconFileDescription size={18} />
                          </ActionIcon>
                          <Menu position="bottom-end" withinPortal>
                            <Menu.Target>
                              <ActionIcon variant="subtle" aria-label="More">
                                <IconDotsVertical size={18} />
                              </ActionIcon>
                            </Menu.Target>
                            <Menu.Dropdown>
                              <Menu.Item>View details</Menu.Item>
                              <Menu.Item>Copy ID</Menu.Item>
                            </Menu.Dropdown>
                          </Menu>
                        </Group>
                      </Table.Td>
                    </Table.Tr>

                    {notLast && (
                      <Table.Tr key={`div-${r.id}`}>
                        <Table.Td colSpan={4} p={0}>
                          <Divider color={dividerColor} />
                        </Table.Td>
                      </Table.Tr>
                    )}
                  </>
                );
              })}
              {filtered.length === 0 && (
                <Table.Tr>
                  <Table.Td colSpan={4}>
                    <Text c="dimmed">No transactions in this range.</Text>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </Tabs.Panel>
      </Tabs>
    </Card>
  );
}
