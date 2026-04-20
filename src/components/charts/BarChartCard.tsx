import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '../layout/Card';
import type { AnalyticsResponse } from '../../utils/mockData';
import { formatCurrency } from '../../utils/format';

interface BarChartCardProps {
  data: AnalyticsResponse['revenueSeries'];
}

export const BarChartCard = ({ data }: BarChartCardProps) => (
  <Card title="Revenue by month" className="h-[320px]">
    <div className="h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#64748B' }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748B' }} />
          <Tooltip formatter={(value: number) => formatCurrency(value)} />
          <Bar dataKey="revenue" fill="#0ea5e9" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </Card>
);
