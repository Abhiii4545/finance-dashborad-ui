import { useState, useEffect, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';
import { ChartSkeleton } from '../UI/Skeleton';

const CATEGORY_COLORS = {
  Food: '#00d4ff',
  Transport: '#10b981',
  Entertainment: '#f59e0b',
  Health: '#ef4444',
  Shopping: '#7c3aed',
  Utilities: '#ec4899',
  Rent: '#3b82f6',
};

export default function SpendingDonutChart({ transactions, selectedCategory, onCategorySelect }) {
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const { data, total } = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const categoryTotals = {};
    expenses.forEach((t) => { categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount; });
    const d = Object.entries(categoryTotals).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
    return { data: d, total: d.reduce((s, x) => s + x.value, 0) };
  }, [transactions]);

  if (loading) return <ChartSkeleton height={300} />;

  if (data.length === 0) {
    return (
      <div className="card p-5">
        <h3 className="text-[13px] font-semibold text-white/70 mb-0.5 font-sans">Spending Breakdown</h3>
        <p className="text-[12px] text-white/30 text-center py-16">No expense data for this period</p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload || payload.length === 0) return null;
    const item = payload[0];
    const pct = ((item.value / total) * 100).toFixed(1);
    return (
      <div className="bg-navy-900/95 border border-white/[0.08] rounded-lg px-3 py-2 backdrop-blur-sm">
        <p className="text-[11px] font-semibold font-sans" style={{ color: CATEGORY_COLORS[item.name] || '#00d4ff' }}>
          {item.name}
        </p>
        <p className="text-[12px] font-mono font-semibold text-white/70 mt-0.5 tracking-[-0.02em]">{formatCurrency(item.value)}</p>
        <p className="text-[10px] text-white/30 mt-0.5">{pct}% of total</p>
      </div>
    );
  };

  // The center label shows selected category or total
  const centerLabel = selectedCategory
    ? { top: selectedCategory.toUpperCase(), bottom: formatCurrency(data.find(d => d.name === selectedCategory)?.value || 0) }
    : { top: 'TOTAL', bottom: formatCurrency(total) };

  const CenterLabel = () => (
    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
      <tspan x="50%" dy="-6" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="Sora" fontWeight="600" letterSpacing="0.1em">
        {centerLabel.top}
      </tspan>
      <tspan x="50%" dy="18" fill="rgba(255,255,255,0.7)" fontSize="14" fontFamily="DM Mono" fontWeight="600">
        {centerLabel.bottom}
      </tspan>
    </text>
  );

  const handleSegmentClick = (entry) => {
    if (selectedCategory === entry.name) {
      onCategorySelect(null);
    } else {
      onCategorySelect(entry.name);
    }
  };

  return (
    <div className="card p-5 animate-fade-up" style={{ animationDelay: '300ms' }}>
      <div className="flex items-center justify-between mb-0.5">
        <h3 className="text-[13px] font-semibold text-white/70 font-sans">Spending Breakdown</h3>
        {selectedCategory && (
          <button
            onClick={() => onCategorySelect(null)}
            className="text-[10px] text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            Clear filter
          </button>
        )}
      </div>
      <p className="text-[11px] text-white/25 mb-5">
        {selectedCategory ? `Filtered: ${selectedCategory}` : 'Click a segment to filter transactions'}
      </p>

      <div className="flex flex-col lg:flex-row items-center gap-4">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={(_, index) => handleSegmentClick(data[index])}
              style={{ cursor: 'pointer' }}
              isAnimationActive={true}
              animationDuration={800}
            >
              {data.map((entry, index) => {
                const isSelected = selectedCategory === entry.name;
                const isDimmed = selectedCategory && !isSelected;
                return (
                  <Cell
                    key={entry.name}
                    fill={CATEGORY_COLORS[entry.name] || '#4b5563'}
                    opacity={isDimmed ? 0.15 : (activeIndex === null || activeIndex === index ? 1 : 0.4)}
                    style={{ transition: 'opacity 0.2s ease', filter: isSelected ? 'brightness(1.2)' : 'none' }}
                  />
                );
              })}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <CenterLabel />
          </PieChart>
        </ResponsiveContainer>

        {/* Interactive Legend */}
        <div className="flex flex-wrap lg:flex-col gap-1.5 lg:gap-1.5 min-w-[130px]">
          {data.map((entry) => {
            const isSelected = selectedCategory === entry.name;
            const isDimmed = selectedCategory && !isSelected;
            return (
              <button
                key={entry.name}
                onClick={() => handleSegmentClick(entry)}
                className={`flex items-center gap-2 px-2 py-1 rounded-md text-left transition-all duration-150 w-full
                  ${isSelected ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'}`}
              >
                <div
                  className="w-2 h-2 rounded-full shrink-0 transition-opacity"
                  style={{ backgroundColor: CATEGORY_COLORS[entry.name] || '#4b5563', opacity: isDimmed ? 0.3 : 1 }}
                />
                <span className={`text-[11px] font-sans transition-colors ${isDimmed ? 'text-white/15' : 'text-white/40'}`}>
                  {entry.name}
                </span>
                <span className={`text-[11px] font-mono ml-auto transition-colors ${isDimmed ? 'text-white/10' : 'text-white/25'}`}>
                  {((entry.value / total) * 100).toFixed(0)}%
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
