import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const data = [
  { name: 'Jan', tasks: 400 },
  { name: 'Feb', tasks: 300 },
  { name: 'Mar', tasks: 600 },
  { name: 'Apr', tasks: 800 },
  { name: 'May', tasks: 700 },
  { name: 'Jun', tasks: 900 },
];

const AnimatedChart = () => {
  const { theme } = useTheme();

  // Cores dinâmicas baseadas no tema
  const axisColor = theme === 'light' ? '#6b7280' : '#9ca3af'; // gray-500 / gray-400
  const barColor = theme === 'light' ? '#111827' : '#f3f4f6';  // gray-900 / gray-100
  const tooltipBg = theme === 'light' ? '#ffffff' : '#1f2937'; // white / gray-800
  const tooltipBorder = theme === 'light' ? '#cccccc' : '#4b5563'; // gray-300 / gray-600

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={axisColor} strokeOpacity={0.3} />
        <XAxis dataKey="name" stroke={axisColor} />
        <YAxis stroke={axisColor} />
        <Tooltip
          contentStyle={{
            backgroundColor: tooltipBg,
            border: `1px solid ${tooltipBorder}`,
            borderRadius: '8px'
          }}
          cursor={{ fill: 'rgba(156, 163, 175, 0.1)' }}
        />
        <Bar
          dataKey="tasks"
          fill={barColor}
          radius={[4, 4, 0, 0]}
          animationDuration={1500}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AnimatedChart;