'use client';

import {
  ActionIcon,
  Card,
  Group,
  Menu,
  Table,
  Tabs,
  Text,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import {
  IconBell,
  IconDotsVertical,
  IconExternalLink,
  IconReceipt,
} from '@tabler/icons-react';
import { useEffect, useMemo } from 'react';
import { toDate } from '@/utils/date/date';
import {
  type Transaction,
  type TransactionTab,
  useTransactionsFilter,
} from './hooks/useTransactionsFilter';
import classes from './PaymentHistoryTable.module.css';

type PaymentHistoryTableProps = {
  title?: string;
  start?: Date | null;
  end?: Date | null;
  data?: Transaction[];
  timeZone?: string;
};

const DEFAULT_DATA: Transaction[] = [
  {
    id: '1',
    date: '2024-08-13T20:13:00-04:00',
    type: 'Storage fee',
    amount: -0.48,
    tokenSymbol: '$HAVE',
    category: 'storage',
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
  data = DEFAULT_DATA,
  timeZone,
}: PaymentHistoryTableProps) {
  const { filteredRows, activeTab, setActiveTab, dateFilter, setDateFilter } =
    useTransactionsFilter({ data });

  useEffect(() => {
    if (start || end) setDateFilter([start, end]);
  }, [start, end, setDateFilter]);

  const dateTimeFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short',
        timeZone,
      }),
    [timeZone],
  );

  const numberFormatter = useMemo(
    () =>
      new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [],
  );

  return (
    <Card p="xl" radius="xl" role="region">
      <Group justify="space-between" align="start" mb="md" wrap="nowrap">
        <Text fz={40} fw={600}>
          {title}
        </Text>
        <Group wrap="nowrap">
          <DatePickerInput
            label="Start Date"
            placeholder="MM/DD/YYYY"
            value={dateFilter[0]}
            onChange={(d) =>
              setDateFilter([d ? new Date(d) : null, dateFilter[1]])
            }
            radius="md"
            size="md"
            styles={{ input: { width: 200 } }}
            clearable
          />
          <DatePickerInput
            label="End Date"
            placeholder="MM/DD/YYYY"
            value={dateFilter[1]}
            onChange={(d) =>
              setDateFilter([dateFilter[0], d ? new Date(d) : null])
            }
            radius="md"
            size="md"
            styles={{ input: { width: 200 } }}
            clearable
          />
        </Group>
      </Group>

      <Group mb={64} mt={'lg'} gap="sm">
        <IconBell size={32} strokeWidth={1} />
        <Text ml={12}>This is a test environment – transactions not real.</Text>
      </Group>

      <Tabs
        value={activeTab}
        onChange={(v) => setActiveTab((v as TransactionTab) ?? 'All')}
      >
        <Tabs.List className={classes.tab} mb="xs">
          <Tabs.Tab value="All">Summary</Tabs.Tab>
          <Tabs.Tab value="storage">Storage</Tabs.Tab>
          <Tabs.Tab value="bandwidth">Bandwidth</Tabs.Tab>
          <Tabs.Tab value="other">Other fees</Tabs.Tab>
          <Tabs.Tab value="credits">Credits</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value={activeTab}>
          <Table
            verticalSpacing="lg"
            highlightOnHover={false}
            withRowBorders
            style={{ width: '100%' }}
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th style={{ width: 300 }} scope="col">
                  Date
                </Table.Th>
                <Table.Th style={{ width: 300 }} scope="col">
                  Type
                </Table.Th>
                <Table.Th style={{ width: 200 }} scope="col">
                  Amount
                </Table.Th>
                <Table.Th style={{ width: 64 }} scope="col">
                  Actions
                </Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {filteredRows.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={4}>
                    <Text c="dimmed">No transactions match your filters.</Text>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filteredRows.map((row) => {
                  const amountText = `${row.amount > 0 ? '+' : ''}${numberFormatter.format(row.amount)} ${
                    row.tokenSymbol ?? '$HAVE'
                  }`;
                  return (
                    <Table.Tr key={row.id}>
                      <Table.Td style={{ width: 300 }}>
                        <Group gap={6}>
                          <Text>
                            {dateTimeFormatter.format(toDate(row.date))}
                          </Text>
                          {row.link && (
                            <ActionIcon
                              size="sm"
                              variant="subtle"
                              component="a"
                              href={row.link}
                              target="_blank"
                              color="black"
                            >
                              <IconExternalLink size={16} />
                            </ActionIcon>
                          )}
                        </Group>
                      </Table.Td>

                      <Table.Td style={{ width: 300 }}>
                        <Text>{row.type}</Text>
                      </Table.Td>

                      <Table.Td style={{ width: 200 }}>
                        <Text>{amountText}</Text>
                      </Table.Td>

                      <Table.Td style={{ width: 64 }}>
                        <Group wrap="nowrap" gap="xs">
                          <ActionIcon variant="subtle">
                            <IconReceipt color="black" size={18} />
                          </ActionIcon>
                          <Menu position="bottom-end" withinPortal>
                            <Menu.Target>
                              <ActionIcon color="black" variant="subtle">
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
                  );
                })
              )}
            </Table.Tbody>
          </Table>
        </Tabs.Panel>
      </Tabs>
    </Card>
  );
}
