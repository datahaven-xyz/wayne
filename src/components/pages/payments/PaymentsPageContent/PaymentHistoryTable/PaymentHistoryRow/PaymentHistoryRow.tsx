'use client';

import { ActionIcon, Group, Menu, Table, Text } from '@mantine/core';
import {
  IconDotsVertical,
  IconExternalLink,
  IconReceipt,
} from '@tabler/icons-react';
import { toDate } from '@/utils/date/date';
import type { Transaction } from '../hooks/useTransactionsFilter';

type PaymentHistoryRowProps = {
  row: Transaction;
};

const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZoneName: 'short',
});

const numberFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function PaymentHistoryRow({ row }: PaymentHistoryRowProps) {
  const amountText = `${row.amount > 0 ? '+' : ''}${numberFormatter.format(row.amount)} ${row.tokenSymbol ?? '$HAVE'}`;

  return (
    <Table.Tr>
      <Table.Td style={{ width: 300 }}>
        <Group gap={6}>
          <Text>{dateTimeFormatter?.format(toDate(row.date))}</Text>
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
}
