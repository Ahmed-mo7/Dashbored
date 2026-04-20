import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '../layout/Card';
import type { AnalyticsResponse } from '../../utils/mockData';

interface LineChartCardProps {
  data: AnalyticsResponse['visitorsSeries'];
}

export const LineChartCard = ({ data }: LineChartCardProps) => (
  <Card title="Weekly visitors" className="h-[320px]">
    <div className="h-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" vertical={false} />
          <XAxis dataKey="week" tickLine={false} axisLine={false} tick={{ fill: '#64748B' }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748B' }} />
          <Tooltip formatter={(value: number) => `${value.toLocaleString()} users`} />
          <Line type="monotone" dataKey="visitors" stroke="#14b8a6" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </Card>
);
