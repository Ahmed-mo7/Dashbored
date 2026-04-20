import { useMemo, useState } from 'react';

type SortDirection = 'asc' | 'desc';

export const useTableFilter = <T extends Record<string, unknown>>(items: T[]) => {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [direction, setDirection] = useState<SortDirection>('asc');

  const filtered = useMemo(() => {
    const lower = query.toLowerCase();
    const result = items.filter((item) =>
      Object.values(item).some((value) =>
        String(value).toLowerCase().includes(lower)
      )
    );

    if (!sortKey) return result;

    const sorted = [...result].sort((a, b) => {
      const left = a[sortKey];
      const right = b[sortKey];
      const compare = String(left).localeCompare(String(right), undefined, { numeric: true });
      return direction === 'asc' ? compare : -compare;
    });

    return sorted;
  }, [items, query, sortKey, direction]);

  const toggleSort = (key: keyof T) => {
    if (sortKey === key) {
      setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      return;
    }
    setSortKey(key);
    setDirection('asc');
  };

  return {
    query,
    setQuery,
    sortKey,
    direction,
    filtered,
    toggleSort,
  };
};
