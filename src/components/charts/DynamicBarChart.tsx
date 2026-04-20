import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '../layout/Card';
import type { CsvRow } from '../../hooks/useCSVData';

interface DynamicBarChartProps {
  rows: CsvRow[];
  xKey: string;
  yKey: string;
  title: string;
}

export const DynamicBarChart = ({ rows, xKey, yKey, title }: DynamicBarChartProps) => {
  const data = rows.map((row, index) => ({
    label: row[xKey] ?? `Item ${index + 1}`,
    value: typeof row[yKey] === 'number' ? row[yKey] : Number(row[yKey]) || 0,
  }));

  if (!rows.length) {
    return <Card title={title}>No dataset loaded yet. Upload a CSV file to view the bar chart.</Card>;
  }

  return (
    <Card title={title} className="h-[320px]">
      <div className="h-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 18, left: -8, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: '#64748B' }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748B' }} />
            <Tooltip formatter={(value: number) => value.toLocaleString()} />
            <Bar dataKey="value" fill="#0ea5e9" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
