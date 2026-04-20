import { useMemo, useState } from 'react';
import { Card } from '../layout/Card';
import { useTableFilter } from '../../hooks/useTableFilter';
import type { CsvRow } from '../../hooks/useCSVData';

interface DataTableProps {
  rows: CsvRow[];
  columns: string[];
}

export const DataTable = ({ rows, columns }: DataTableProps) => {
  const [filterColumn, setFilterColumn] = useState<string | null>(null);
  const [filterValue, setFilterValue] = useState<string>('All');
  const { query, setQuery, filtered, sortKey, direction, toggleSort } = useTableFilter<CsvRow>(rows);

  const availableStringColumns = useMemo(
    () => columns.filter((column) => rows.some((row) => typeof row[column] === 'string' && row[column] !== null)),
    [columns, rows]
  );

  const columnFilterValues = useMemo(() => {
    if (!filterColumn) return [];
    const values = new Set<string>();
    rows.forEach((row) => {
      const cell = row[filterColumn];
      if (cell !== null && cell !== undefined) values.add(String(cell));
    });
    return Array.from(values).sort();
  }, [filterColumn, rows]);

  const filteredRows = useMemo(() => {
    const rowsWithFilter = filtered.filter((row) => {
      if (!filterColumn || filterValue === 'All') return true;
      return String(row[filterColumn] ?? 'Unknown') === filterValue;
    });
    return rowsWithFilter;
  }, [filtered, filterColumn, filterValue]);

  const renderSortIcon = (key: keyof CsvRow) => {
    if (sortKey !== key) return '⇅';
    return direction === 'asc' ? '▲' : '▼';
  };

  return (
    <Card title="Dataset table" className="overflow-hidden">
      <div className="mb-5 grid gap-4 md:grid-cols-3 md:items-end">
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Search dataset</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search across all columns"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-slate-800"
          />
        </label>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Filter column</label>
          <select
            value={filterColumn ?? ''}
            onChange={(event) => {
              const selected = event.target.value || null;
              setFilterColumn(selected);
              setFilterValue('All');
            }}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-slate-800"
          >
            <option value="">Choose column</option>
            {availableStringColumns.map((column) => (
              <option key={column} value={column}>
                {column}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Filter value</label>
          <select
            value={filterValue}
            onChange={(event) => setFilterValue(event.target.value)}
            disabled={!filterColumn}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-slate-800"
          >
            <option value="All">All values</option>
            {columnFilterValues.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">
                  <button type="button" className="flex items-center gap-2" onClick={() => toggleSort(column as keyof CsvRow)}>
                    {column}
                    <span className="text-xs">{renderSortIcon(column as keyof CsvRow)}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:bg-slate-900 dark:divide-slate-800">
            {filteredRows.map((row, rowIndex) => (
              <tr key={rowIndex} className="transition hover:bg-slate-50 dark:hover:bg-slate-800">
                {columns.map((column) => (
                  <td key={`${rowIndex}-${column}`} className="px-4 py-4 text-slate-700 dark:text-slate-200">
                    {row[column] ?? '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
