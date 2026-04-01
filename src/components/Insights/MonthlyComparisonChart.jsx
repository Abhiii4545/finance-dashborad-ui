import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getMonthlyBreakdown } from '../../utils/computeInsights';
import { formatCurrency } from '../../utils/formatCurrency';
import { ChartSkeleton } from '../UI/Skeleton';

export default function MonthlyComparisonChart({ transactions, selectedCategory, onClearCategory }) {
  const [loading, setLoading] = useState(true);

  // Remount animation on data change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [transactions, selectedCategory]);

  if (loading) return <ChartSkeleton height={350} />;

  const data = getMonthlyBreakdown(transactions, selectedCategory);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || payload.length === 0) return null;
    return (
      <div className="bg-navy-900/95 border border-white/[0.08] px-3.5 py-3 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-md">
        <p className="text-[12px] font-bold text-white/80 mb-2 font-sans">{label}</p>
        <div className="space-y-1.5">
          {payload.map((entry, i) => {
            // Hide income in tooltip if category is selected (since only expense is tracked for category right now)
            if (selectedCategory && entry.name === 'Income') return null;
            if (entry.value === 0) return null;

            return (
              <div key={i} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-[11px] text-white/50 font-sans">{entry.name}</span>
                </div>
                <span className="text-[12px] font-mono font-semibold tracking-[-0.02em]" style={{ color: entry.color }}>
                  {formatCurrency(entry.value)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="card p-5 lg:p-6 animate-fade-up relative h-full flex flex-col" style={{ animationDelay: '200ms' }}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-[14px] font-semibold text-white/90 mb-1 font-sans">
            {selectedCategory ? `${selectedCategory} Trend` : 'Monthly Comparison'}
          </h3>
          <p className="text-[12px] text-white/40 font-sans">
            {selectedCategory ? `Viewing expenses exclusively for ${selectedCategory}` : 'Income vs Expenses per month'}
          </p>
        </div>
        
        {selectedCategory && (
          <button 
            onClick={onClearCategory}
            className="flex items-center gap-1.5 text-[11px] font-semibold text-cyan-400 bg-cyan-400/10 hover:bg-cyan-400/20 px-3 py-1.5 rounded-lg transition-colors focus-ring"
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear Filter
          </button>
        )}
      </div>

      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 5 }} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'Sora' }}
              axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
              tickLine={false}
              dy={10}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontFamily: 'DM Mono' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`}
              width={45}
              dx={-5}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            
            {!selectedCategory && (
              <Legend
                wrapperStyle={{ paddingTop: '20px', fontFamily: 'Sora', fontSize: 11, opacity: 0.6 }}
                iconType="circle"
                iconSize={8}
              />
            )}
            
            {!selectedCategory && (
              <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
            )}
            
            <Bar 
              dataKey="expense" 
              name={selectedCategory || "Expenses"} 
              fill={selectedCategory ? "#00d4ff" : "#ef4444"} 
              radius={[4, 4, 0, 0]} 
              maxBarSize={40} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
