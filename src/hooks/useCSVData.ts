import { useCallback, useMemo, useState } from 'react';
import { parseCsvFile } from '../services/csvService';
import { sampleCsvContent } from '../utils/sampleCsv';

export type CsvValue = string | number | null;
export type CsvRow = Record<string, CsvValue>;

interface CsvDataset {
  id: string;
  name: string;
  rows: CsvRow[];
  columns: string[];
  numericColumns: string[];
  stringColumns: string[];
}

const getColumnTypes = (rows: CsvRow[], columns: string[]) => {
  const numericColumns = new Set<string>();
  const stringColumns = new Set<string>();

  rows.slice(0, 20).forEach((row) => {
    columns.forEach((column) => {
      const value = row[column];
      if (typeof value === 'number') {
        numericColumns.add(column);
      } else if (typeof value === 'string' && value.trim().length > 0) {
        stringColumns.add(column);
      }
    });
  });

  return {
    numericColumns: Array.from(numericColumns),
    stringColumns: Array.from(stringColumns),
  };
};

const createId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
};

const createDataset = (name: string, rows: CsvRow[], columns: string[]): CsvDataset => {
  const { numericColumns, stringColumns } = getColumnTypes(rows, columns);
  return {
    id: createId(),
    name,
    rows,
    columns,
    numericColumns,
    stringColumns,
  };
};

export const useCSVData = () => {
  const [datasets, setDatasets] = useState<CsvDataset[]>([]);
  const [activeDatasetId, setActiveDatasetId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeDataset = useMemo(
    () => datasets.find((dataset) => dataset.id === activeDatasetId) ?? datasets[0] ?? null,
    [datasets, activeDatasetId]
  );

  const addDataset = useCallback(async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const parsed = await parseCsvFile(file);
      const dataset = createDataset(file.name, parsed.rows, parsed.columns);
      setDatasets((current) => [...current, dataset]);
      setActiveDatasetId(dataset.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV file.');
    } finally {
      setLoading(false);
    }
  }, []);

  const addSampleDataset = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const blob = new Blob([sampleCsvContent], { type: 'text/csv' });
      const file = new File([blob], 'sample-data.csv', { type: 'text/csv' });
      const parsed = await parseCsvFile(file);
      const dataset = createDataset('Sample dataset', parsed.rows, parsed.columns);
      setDatasets((current) => [...current, dataset]);
      setActiveDatasetId(dataset.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load sample data.');
    } finally {
      setLoading(false);
    }
  }, []);

  const selectDataset = useCallback((id: string) => {
    setActiveDatasetId(id);
  }, []);

  const resetDatasets = useCallback(() => {
    setDatasets([]);
    setActiveDatasetId(null);
    setError(null);
  }, []);

  return {
    activeDataset,
    datasets,
    loading,
    error,
    addDataset,
    addSampleDataset,
    selectDataset,
    resetDatasets,
  };
};
