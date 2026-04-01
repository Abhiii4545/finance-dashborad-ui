import { useState, useEffect, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { format, parseISO } from 'date-fns';
import { formatCurrency } from '../../utils/formatCurrency';
import { ChartSkeleton } from '../UI/Skeleton';

const VIEW_MODES = [
  { key: 'balance', label: 'Balance' },
  { key: 'breakdown', label: 'Inc vs Exp' },
];

export default function BalanceTrendChart({ transactions }) {
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('balance');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const chartData = useMemo(() => {
    const monthlyData = {};
    const sorted = [...transactions].sort((a, b) => a.date.localeCompare(b.date));
    sorted.forEach((t) => {
      const monthKey = format(parseISO(t.date), 'yyyy-MM');
      const monthLabel = format(parseISO(t.date), 'MMM');
      if (!monthlyData[monthKey]) monthlyData[monthKey] = { month: monthLabel, income: 0, expense: 0 };
      if (t.type === 'income') monthlyData[monthKey].income += t.amount;
      else monthlyData[monthKey].expense += t.amount;
    });
    let runningBalance = 0;
    return Object.keys(monthlyData).sort().map((key) => {
      runningBalance += monthlyData[key].income - monthlyData[key].expense;
      return { month: monthlyData[key].month, balance: runningBalance, income: monthlyData[key].income, expense: monthlyData[key].expense };
    });
  }, [transactions]);

  if (loading) return <ChartSkeleton height={300} />;

  if (chartData.length === 0) {
    return (
      <div className="card p-5">
        <h3 className="text-[13px] font-semibold text-white/70 mb-0.5 font-sans">Balance Trend</h3>
        <p className="text-[12px] text-white/30 text-center py-16">No data for this period</p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || payload.length === 0) return null;
    return (
      <div className="bg-navy-900/95 border border-white/[0.08] rounded-lg px-3 py-2 backdrop-blur-sm">
        <p className="text-[11px] font-semibold text-white/70 mb-1 font-sans">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-[11px] font-mono font-semibold tracking-[-0.02em]" style={{ color: entry.color || entry.stroke }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="card p-5 animate-fade-up" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-[13px] font-semibold text-white/70 font-sans">Balance Trend</h3>
        {/* View mode toggle */}
        <div className="flex items-center gap-0.5 bg-navy-800/80 rounded-md p-0.5">
          {VIEW_MODES.map((m) => (
            <button
              key={m.key}
              onClick={() => setViewMode(m.key)}
              className={`px-2 py-1 text-[10px] font-medium rounded transition-all ${
                viewMode === m.key
                  ? 'bg-cyan-400/10 text-cyan-400'
                  : 'text-white/30 hover:text-white/50'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-white/25 mb-5">
        {viewMode === 'balance' ? 'Cumulative balance over time' : 'Monthly income vs expenses'}
      </p>

      <ResponsiveContainer width="100%" height={280}>
        {viewMode === 'balance' ? (
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <defs>
              <linearGradient id="balGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11, fontFamily: 'Sora' }} axisLine={{ stroke: 'rgba(255,255,255,0.06)' }} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} width={50} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="balance" name="Balance" stroke="#00d4ff" strokeWidth={2} fill="url(#balGrad2)"
              dot={{ r: 3.5, fill: '#080d1a', stroke: '#00d4ff', strokeWidth: 2 }}
              activeDot={{ r: 5, fill: '#00d4ff', stroke: '#080d1a', strokeWidth: 2 }}
              isAnimationActive={true} animationDuration={800}
            />
          </AreaChart>
        ) : (
          <BarChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11, fontFamily: 'Sora' }} axisLine={{ stroke: 'rgba(255,255,255,0.06)' }} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} width={50} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontFamily: 'Sora', fontSize: 10 }} iconType="circle" iconSize={6} />
            <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={32} isAnimationActive={true} animationDuration={600} />
            <Bar dataKey="expense" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={32} isAnimationActive={true} animationDuration={600} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
