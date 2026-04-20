import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card } from '../layout/Card';
import type { AnalyticsResponse } from '../../utils/mockData';

interface PieChartCardProps {
  data: AnalyticsResponse['sourceBreakdown'];
}

const palette = ['#38bdf8', '#22c55e', '#f97316', '#a855f7'];

export const PieChartCard = ({ data }: PieChartCardProps) => (
  <Card title="Traffic sources" className="h-[320px]">
    <div className="h-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="45%" innerRadius={50} outerRadius={90} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={palette[index % palette.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `${value}%`} />
          <Legend verticalAlign="bottom" height={40} iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </Card>
);
