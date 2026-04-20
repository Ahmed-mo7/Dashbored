import Papa from 'papaparse';
import type { CsvRow } from '../hooks/useCSVData';

const parseValue = (value: string | null | undefined) => {
  if (value === undefined || value === null || value.trim() === '') {
    return null;
  }

  const numericValue = Number(value.replace(/,/g, ''));
  if (!Number.isNaN(numericValue) && /^-?\d+(\.\d+)?$/.test(value.trim().replace(/,/g, ''))) {
    return numericValue;
  }

  return value.trim();
};

interface ParsedCsvResult {
  rows: CsvRow[];
  columns: string[];
}

export const parseCsvFile = (file: File): Promise<ParsedCsvResult> => {
  return new Promise((resolve, reject) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      reject(new Error('Please upload a CSV file.'));
      return;
    }

    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header: string) => header.trim(),
      complete: (results: Papa.ParseResult<Record<string, string>>) => {
        const columns = results.meta.fields ?? [];
        if (!columns.length) {
          reject(new Error('CSV file contains no headers.'));
          return;
        }

        const rows = results.data.map((item: Record<string, string>) => {
          const row: CsvRow = {};
          columns.forEach((column: string) => {
            row[column] = parseValue(item[column]);
          });
          return row;
        });

        if (!rows.length) {
          reject(new Error('CSV file contains no data rows.'));
          return;
        }

        resolve({ rows, columns });
      },
      error: (error: Error) => {
        reject(new Error(error.message || 'Failed to parse CSV.'));
      },
    });
  });
};
