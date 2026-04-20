import { useMemo } from 'react';
import { CsvUploader } from '../components/ui/CsvUploader';
import { DynamicBarChart } from '../components/charts/DynamicBarChart';
import { DynamicLineChart } from '../components/charts/DynamicLineChart';
import { DynamicPieChart } from '../components/charts/DynamicPieChart';
import { DataTable } from '../components/table/DataTable';
import { Sidebar } from '../components/layout/Sidebar';
import { Topbar } from '../components/layout/Topbar';
import { Card } from '../components/layout/Card';
import { ErrorBanner } from '../components/ui/ErrorBanner';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { useCSVData } from '../hooks/useCSVData';
import { useTheme } from '../hooks/useTheme';
import { formatCurrency, formatNumber } from '../utils/format';

const summarizeDataset = (rows: any[], numericColumns: string[], stringColumns: string[]) => {
  const rowsCount = rows.length;
  const firstMetric = numericColumns[0];
  const secondMetric = numericColumns[1];
  const labelColumn = stringColumns[0];

  const total = firstMetric
    ? rows.reduce((sum, row) => sum + (typeof row[firstMetric] === 'number' ? row[firstMetric] : Number(row[firstMetric]) || 0), 0)
    : 0;
  const average = firstMetric ? total / rowsCount : 0;
  const uniqueLabels = labelColumn ? new Set(rows.map((row) => String(row[labelColumn] ?? 'Unknown'))).size : 0;

  return [
    {
      title: 'Rows',
      value: formatNumber(rowsCount),
      subtitle: 'Total dataset rows',
    },
    {
      title: firstMetric ? `Total ${firstMetric}` : 'Primary metric',
      value: firstMetric ? (firstMetric.toLowerCase().includes('revenue') ? formatCurrency(total) : formatNumber(total)) : '—',
      subtitle: firstMetric ? `Sum of ${firstMetric}` : 'Upload a dataset',
    },
    {
      title: firstMetric ? `Average ${firstMetric}` : 'Average metric',
      value: firstMetric ? formatNumber(average) : '—',
      subtitle: firstMetric ? `Mean ${firstMetric} value` : 'No numeric values',
    },
    {
      title: labelColumn ? `Unique ${labelColumn}` : 'Unique categories',
      value: labelColumn ? formatNumber(uniqueLabels) : '—',
      subtitle: labelColumn ? `Distinct ${labelColumn} values` : 'No category column',
    },
  ];
};

export default function Dashboard() {
  const { activeDataset, datasets, loading, error, addDataset, addSampleDataset, selectDataset } = useCSVData();
  const { theme, themeClass, toggleTheme } = useTheme();

  const firstNumeric = activeDataset?.numericColumns[0] ?? '';
  const firstText = activeDataset?.stringColumns[0] ?? activeDataset?.columns[0] ?? '';
  const secondNumeric = activeDataset?.numericColumns[1] ?? firstNumeric;

  const kpis = useMemo(() => {
    if (!activeDataset) return [];
    return summarizeDataset(activeDataset.rows, activeDataset.numericColumns, activeDataset.stringColumns);
  }, [activeDataset]);

  return (
    <div className={themeClass}>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto flex min-h-screen max-w-[1600px] gap-8 px-6 py-8 xl:px-10">
          <Sidebar>
            <div className="mt-8" />
          </Sidebar>

          <main className="w-full">
            <Topbar toggleTheme={toggleTheme} currentTheme={theme} />
            <CsvUploader
              loading={loading}
              datasets={datasets.map((dataset) => ({ id: dataset.id, name: dataset.name, rowCount: dataset.rows.length }))}
              selectedDatasetId={activeDataset?.id ?? null}
              onFileUpload={addDataset}
              onLoadSample={addSampleDataset}
              onSelectDataset={selectDataset}
            />

            {loading && <LoadingSpinner />}
            {error && <ErrorBanner message={error} />}

            {!activeDataset && !loading && !error && (
              <Card className="rounded-3xl border-slate-200 bg-slate-50 p-8 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                <h2 className="text-xl font-semibold">No CSV data loaded yet</h2>
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  Upload a CSV file or load the sample dataset to begin exploring charts, KPIs, and table data.
                </p>
              </Card>
            )}

            {activeDataset && (
              <>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                  {kpis.map((metric) => (
                    <Card key={metric.title} className="rounded-[2rem] border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                      <div className="flex flex-col gap-3">
                        <div>
                          <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{metric.title}</p>
                          <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-slate-100">{metric.value}</p>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{metric.subtitle}</p>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 grid gap-6 xl:grid-cols-3">
                  <DynamicBarChart rows={activeDataset.rows} xKey={firstText} yKey={firstNumeric} title={`Bar chart of ${firstNumeric}`} />
                  <DynamicLineChart rows={activeDataset.rows} xKey={firstText} yKey={firstNumeric} title={`Line chart of ${firstNumeric}`} />
                  <DynamicPieChart rows={activeDataset.rows} categoryKey={firstText} valueKey={secondNumeric} title={`Pie chart by ${firstText}`} />
                </div>

                <div className="mt-6">
                  <DataTable rows={activeDataset.rows} columns={activeDataset.columns} />
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
