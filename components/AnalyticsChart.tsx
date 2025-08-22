import React, { FC } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { FrameData } from '../types';

interface AnalyticsChartProps {
  data: FrameData[];
}

const AnalyticsChart: FC<AnalyticsChartProps> = ({ data }) => {
  const chartData = data.map(frame => ({
    time: `${frame.timestamp}s`,
    'People Count': frame.peopleCount,
    'Density (%)': frame.density
  }));

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#415A77" />
          <XAxis dataKey="time" stroke="#E0E1DD" />
          <YAxis yAxisId="left" stroke="#E0E1DD" />
          <YAxis yAxisId="right" orientation="right" stroke="#E0E1DD" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1B263B',
              borderColor: '#415A77',
              color: '#E0E1DD'
            }}
          />
          <Legend wrapperStyle={{ color: '#E0E1DD' }}/>
          <Line yAxisId="left" type="monotone" dataKey="People Count" stroke="#00F5D4" strokeWidth={2} dot={false} />
          <Line yAxisId="right" type="monotone" dataKey="Density (%)" stroke="#FFD166" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AnalyticsChart;
