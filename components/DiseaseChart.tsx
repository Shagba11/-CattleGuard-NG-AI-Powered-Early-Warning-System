import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Disease } from '../types';
import { CHART_COLORS } from '../constants';

interface DiseaseChartProps {
  stateName: string;
  isDarkMode?: boolean;
}

// Generate deterministic random data for the demo based on state name
const generateData = (state: string) => {
  const data = [];
  const now = new Date();
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Create some "waves" to simulate outbreaks
    const seed = state.length + i;
    const seasonality = Math.sin(i / 5);
    
    data.push({
      date: date.toISOString().split('T')[0].slice(5), // MM-DD
      [Disease.CBPP]: Math.max(0, 20 + Math.sin(seed) * 10 + seasonality * 15),
      [Disease.FMD]: Math.max(0, 15 + Math.cos(seed) * 12 + seasonality * 10),
      [Disease.Anthrax]: Math.max(0, 5 + Math.sin(seed * 2) * 5),
      [Disease.LSD]: Math.max(0, 10 + Math.cos(seed * 0.5) * 8),
      [Disease.Trypanosomiasis]: Math.max(0, 12 + Math.sin(seed * 0.8) * 6),
    });
  }
  return data;
};

export const DiseaseChart: React.FC<DiseaseChartProps> = ({ stateName, isDarkMode = false }) => {
  const data = generateData(stateName);

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 h-96 transition-colors flex flex-col">
      <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 shrink-0">30-Day Disease Incidence Model: {stateName}</h3>
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              {Object.keys(CHART_COLORS).map((key) => (
                <linearGradient key={key} id={`color${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS[key as Disease]} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={CHART_COLORS[key as Disease]} stopOpacity={0}/>
                </linearGradient>
              ))}
            </defs>
            <XAxis 
              dataKey="date" 
              tick={{fontSize: 12, fill: isDarkMode ? '#94a3b8' : '#666'}} 
              stroke={isDarkMode ? '#475569' : '#e5e7eb'}
            />
            <YAxis 
              tick={{fontSize: 12, fill: isDarkMode ? '#94a3b8' : '#666'}} 
              stroke={isDarkMode ? '#475569' : '#e5e7eb'}
            />
            <CartesianGrid 
              strokeDasharray="3 3" 
              vertical={false} 
              stroke={isDarkMode ? '#334155' : '#f3f4f6'} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: isDarkMode ? '#1e293b' : '#fff', 
                borderRadius: '8px', 
                border: isDarkMode ? '1px solid #334155' : '1px solid #e5e7eb', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                color: isDarkMode ? '#fff' : '#000'
              }}
              itemStyle={{ color: isDarkMode ? '#e2e8f0' : '#1f2937' }}
            />
            <Legend wrapperStyle={{ color: isDarkMode ? '#cbd5e1' : '#374151' }} />
            <Area type="monotone" dataKey={Disease.CBPP} stroke={CHART_COLORS[Disease.CBPP]} fillOpacity={1} fill={`url(#color${Disease.CBPP})`} />
            <Area type="monotone" dataKey={Disease.FMD} stroke={CHART_COLORS[Disease.FMD]} fillOpacity={1} fill={`url(#color${Disease.FMD})`} />
            <Area type="monotone" dataKey={Disease.Anthrax} stroke={CHART_COLORS[Disease.Anthrax]} fillOpacity={1} fill={`url(#color${Disease.Anthrax})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};