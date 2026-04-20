import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card } from '../layout/Card';
import type { CsvRow } from '../../hooks/useCSVData';

interface DynamicPieChartProps {
  rows: CsvRow[];
  categoryKey: string;
  valueKey: string;
  title: string;
}

const palette = ['#38bdf8', '#22c55e', '#f97316', '#a855f7', '#f43f5e', '#0ea5e9'];

export const DynamicPieChart = ({ rows, categoryKey, valueKey, title }: DynamicPieChartProps) => {
  const grouped = rows.reduce<Record<string, number>>((acc, row, index) => {
    const category = String(row[categoryKey] ?? `Item ${index + 1}`);
    const value = typeof row[valueKey] === 'number' ? row[valueKey] : Number(row[valueKey]) || 0;
    acc[category] = (acc[category] || 0) + value;
    return acc;
  }, {});

  const data = Object.entries(grouped).map(([name, value]) => ({ name, value }));

  if (!rows.length) {
    return <Card title={title}>No dataset loaded yet. Upload a CSV file to view a pie chart.</Card>;
  }

  return (
    <Card title={title} className="h-[320px]">
      <div className="h-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="45%" innerRadius={52} outerRadius={90} paddingAngle={3}>
              {data.map((entry, index) => (
                <Cell key={`${entry.name}-${index}`} fill={palette[index % palette.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => value.toLocaleString()} />
            <Legend verticalAlign="bottom" height={40} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
