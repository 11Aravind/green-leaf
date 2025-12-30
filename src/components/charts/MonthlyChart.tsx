import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../common/Card';

interface ChartData {
  name: string;
  value: number;
}

interface MonthlyChartProps {
  data: ChartData[];
  title: string;
  color?: string;
  valuePrefix?: string;
}

const MonthlyChart: React.FC<MonthlyChartProps> = ({ 
  data, 
  title, 
  color = '#2F7566',  // Logo teal color
  valuePrefix = '₹'
}) => {
  return (
    <Card className="mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="name" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px 12px'
            }}
            formatter={(value) => value ? [`${valuePrefix}${value.toLocaleString()}`, 'Amount'] : ['', 'Amount']}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={3}
            dot={{ fill: color, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default MonthlyChart;
