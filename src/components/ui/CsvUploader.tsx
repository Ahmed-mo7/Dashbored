import { useMemo, useRef } from 'react';
import { Button } from './Button';
import { sampleCsvContent } from '../../utils/sampleCsv';

interface CsvUploaderProps {
  onFileUpload: (file: File) => void;
  onLoadSample: () => void;
  datasets: Array<{ id: string; name: string; rowCount: number }>;
  selectedDatasetId: string | null;
  onSelectDataset: (id: string) => void;
  loading: boolean;
}

export const CsvUploader = ({ onFileUpload, onLoadSample, datasets, selectedDatasetId, onSelectDataset, loading }: CsvUploaderProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const datasetCount = datasets.length;
  const hasDatasets = datasetCount > 0;

  const csvUrl = useMemo(() => {
    return `data:text/csv;charset=utf-8,${encodeURIComponent(sampleCsvContent)}`;
  }, []);

  return (
    <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-glow dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">Upload CSV dataset</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Upload a CSV file and watch charts, KPIs, and table content update automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onFileUpload(file);
              event.target.value = '';
            }}
          />
          <Button type="button" onClick={() => fileInputRef.current?.click()} disabled={loading}>
            {loading ? 'Parsing…' : 'Upload CSV'}
          </Button>
          <a href={csvUrl} download="sample-data.csv" className="inline-flex rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
            Download sample
          </a>
          <Button variant="secondary" type="button" onClick={onLoadSample} disabled={loading}>
            Load sample
          </Button>
        </div>
      </div>

      {hasDatasets && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {datasets.map((dataset) => (
            <button
              key={dataset.id}
              type="button"
              onClick={() => onSelectDataset(dataset.id)}
              className={`rounded-3xl border px-4 py-4 text-left transition ${
                selectedDatasetId === dataset.id
                  ? 'border-sky-500 bg-sky-50 text-slate-900 shadow-sm dark:border-sky-400 dark:bg-slate-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
              }`}
            >
              <p className="font-semibold">{dataset.name}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Rows: {dataset.rowCount}</p>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
