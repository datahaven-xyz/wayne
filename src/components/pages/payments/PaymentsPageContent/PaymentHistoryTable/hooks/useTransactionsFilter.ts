'use client';

import { useMemo, useState } from 'react';
import { addDays, toDate } from '@/utils/date/date';

export type Transaction = {
  id: string;
  date: string | Date;
  type: 'Storage fee' | 'Bandwidth fee' | 'Other fee' | 'Credit';
  amount: number;
  tokenSymbol?: string;
  link?: string;
  category?: 'storage' | 'bandwidth' | 'other' | 'credits';
};

export type TransactionTab =
  | 'All'
  | 'storage'
  | 'bandwidth'
  | 'other'
  | 'credits';
type DateFilter = [Date | null, Date | null];

type UseTransactionsFilterArgs = {
  data?: Transaction[];

  initialTab?: TransactionTab;
};

function filterTransactionList(
  transactions: Transaction[] | undefined,
  tab: TransactionTab = 'All',
  dateFilter?: DateFilter,
) {
  if (!transactions?.length) return [];

  const startOfRange = dateFilter?.[0]
    ? new Date(dateFilter[0]).setHours(0, 0, 0, 0)
    : null;
  const endOfRange = dateFilter?.[1]
    ? addDays(new Date(dateFilter[1]), 1).setHours(0, 0, 0, 0) - 1
    : null;

  const matchesTab = (t: Transaction) => {
    if (tab === 'All') return true;
    if (tab === 'storage') return t.category === 'storage';
    if (tab === 'bandwidth') return t.category === 'bandwidth';
    if (tab === 'other') return t.category === 'other';
    if (tab === 'credits') return t.category === 'credits';
    return true;
  };

  return transactions.filter((t) => {
    if (!matchesTab(t)) return false;
    const time = toDate(t.date).getTime();
    if (startOfRange !== null && time < startOfRange) return false;
    if (endOfRange !== null && time > endOfRange) return false;

    return true;
  });
}

export function useTransactionsFilter({
  data,
  initialTab = 'All',
}: UseTransactionsFilterArgs) {
  const [activeTab, setActiveTab] = useState<TransactionTab>(initialTab);
  const [dateFilter, setDateFilter] = useState<DateFilter>([null, null]);

  const filteredRows = useMemo(() => {
    const rows = filterTransactionList(data, activeTab, dateFilter);
    return rows.sort(
      (a, b) => toDate(b.date).getTime() - toDate(a.date).getTime(),
    );
  }, [data, activeTab, dateFilter]);

  return {
    filteredRows,

    activeTab,
    setActiveTab,
    dateFilter,
    setDateFilter,
  };
}
