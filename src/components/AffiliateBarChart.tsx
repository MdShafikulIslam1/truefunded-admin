"use client"
import TimeFilter from "./TimeFilter";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

interface BarChartData {
  time: string;
  converted: number;
  registered: number;
  views: number;
}

interface AffiliateBarChartProps {
  data?: BarChartData[];
  timeFilter?: 'Monthly' | 'Weekly' | 'Today';
  onTimeFilterChange?: (filter: 'Monthly' | 'Weekly' | 'Today') => void;
}

// Demo data
const defaultBarData: BarChartData[] = [
  { time: '12:10PM', converted: 28, registered: 59, views: 45 },
  { time: '13:10PM', converted: 70, registered: 98, views: 85 },
  { time: '14:10PM', converted: 85, registered: 96, views: 94 },
  { time: '15:10PM', converted: 18, registered: 20, views: 89 },
  { time: '16:10PM', converted: 47, registered: 46, views: 67 },
  { time: '17:10PM', converted: 38, registered: 85, views: 98 }
];

// Affiliate Bar Chart Component
export const AffiliateBarChart: React.FC<AffiliateBarChartProps> = ({
  data = defaultBarData,
  timeFilter = 'Today',
  onTimeFilterChange = () => {}
}) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-white text-lg font-semibold">Recent Affiliate Portal</h3>
        <TimeFilter 
          activeFilter={timeFilter} 
          onFilterChange={onTimeFilterChange} 
        />
      </div>
      
      <div className="h-[550px] max-w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
            />
            <Legend 
              wrapperStyle={{ color: '#9CA3AF' }}
              iconType="rect"
            />
            <Bar 
              dataKey="converted" 
              name="Converted"
              fill="#3b82f6" 
              radius={[2, 2, 0, 0]}
              barSize={12}
            />
            <Bar 
              dataKey="registered" 
              name="Registered"
              fill="#10b981" 
              radius={[2, 2, 0, 0]}
              barSize={12}
            />
            <Bar 
              dataKey="views" 
              name="Views"
              fill="#f59e0b" 
              radius={[2, 2, 0, 0]}
              barSize={12}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};