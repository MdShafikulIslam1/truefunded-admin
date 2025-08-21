"use client"
import TimeFilter from "./TimeFilter";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

interface PieChartData {
  name: string;
  value: number;
  color: string;
}

interface PieChartProps {
  data?: PieChartData[];
  timeFilter?: 'Monthly' | 'Weekly' | 'Today';
  onTimeFilterChange?: (filter: 'Monthly' | 'Weekly' | 'Today') => void;
  title?: string;
}



export const PieChartComponent: React.FC<PieChartProps> = ({
  data,
  timeFilter = 'Today',
  onTimeFilterChange = () => {},
  title
}) => {
  const RADIAN = Math.PI / 180;
  
  const renderCustomizedLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent, name, value
  }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 1.4;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="text-sm"
      >
        <tspan x={x} dy="0">{name}</tspan>
        <tspan x={x} dy="16" className="font-semibold">
          {name === 'New User' ? value : `$${value.toLocaleString()}`}
        </tspan>
      </text>
    );
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-white text-lg font-semibold">{title}</h3>
        <TimeFilter 
          activeFilter={timeFilter} 
          onFilterChange={onTimeFilterChange} 
        />
      </div>
      
      <div className="h-[550px] max-w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-center gap-6 mt-4">
        {data?.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-gray-300 text-sm">{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};