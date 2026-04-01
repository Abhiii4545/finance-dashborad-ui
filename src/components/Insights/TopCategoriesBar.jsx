import { useState, useEffect } from 'react';
import { getTopCategories } from '../../utils/computeInsights';
import { formatCurrency } from '../../utils/formatCurrency';

const CATEGORY_COLORS = {
  Rent: '#3b82f6',
  Shopping: '#7c3aed',
  Food: '#00d4ff',
  Transport: '#10b981',
  Entertainment: '#f59e0b',
  Utilities: '#ec4899',
  Health: '#ef4444',
};

export default function TopCategoriesBar({ transactions, selectedCategory, onSelectCategory }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    // Reset animation on data change
    setAnimated(false);
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, [transactions]);

  const topCategories = getTopCategories(transactions, 5);

  if (topCategories.length === 0) {
    return (
      <div className="card p-6 h-full flex flex-col justify-center animate-fade-up">
        <h3 className="text-[14px] font-semibold text-white/90 mb-4 font-sans text-center">Top Spending</h3>
        <div className="flex flex-col items-center justify-center py-8">
          <svg className="w-10 h-10 text-white/10 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-[12px] text-white/30 text-center font-sans tracking-wide">No expense data available for this period.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-5 lg:p-6 animate-fade-up h-full flex flex-col" style={{ animationDelay: '100ms' }}>
      <div className="mb-6">
        <h3 className="text-[14px] font-semibold text-white/90 mb-1 font-sans">Top Spending</h3>
        <p className="text-[12px] text-white/40 font-sans">Click to cross-filter chart</p>
      </div>

      <div className="space-y-4 flex-1 flex flex-col justify-center">
        {topCategories.map((cat, i) => {
          const baseColor = CATEGORY_COLORS[cat.category] || '#00d4ff';
          const isSelected = selectedCategory === cat.category;
          const isDimmed = selectedCategory && !isSelected;
          
          return (
            <div 
              key={cat.category} 
              onClick={() => onSelectCategory(isSelected ? null : cat.category)}
              className="group cursor-pointer p-2 -mx-2 rounded-lg hover:bg-white/[0.02] transition-colors focus-ring outline-none"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              style={{ animationDelay: `${(i + 1) * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`flex items-center gap-2.5 transition-opacity duration-300 ${isDimmed ? 'opacity-40' : 'opacity-100'}`}>
                  <div className="w-2.5 h-2.5 rounded-full shrink-0 shadow-[0_0_8px_rgba(0,0,0,0.5)]" style={{ backgroundColor: baseColor }} />
                  <span className={`text-[13px] font-sans font-medium transition-colors ${isSelected ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>
                    {cat.category}
                  </span>
                </div>
                <div className={`flex items-center gap-3 transition-opacity duration-300 ${isDimmed ? 'opacity-40' : 'opacity-100'}`}>
                  <span className={`text-[13px] font-mono font-bold tracking-[-0.02em] ${isSelected ? 'text-white' : 'text-white/60 group-hover:text-white/80'}`}>
                    {formatCurrency(cat.amount)}
                  </span>
                  <span className="text-[11px] text-white/30 font-mono w-10 text-right">
                    {cat.percentage.toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="h-[5px] bg-white/[0.04] rounded-full overflow-hidden shadow-inner">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: animated ? `${cat.percentage}%` : '0%',
                    backgroundColor: baseColor,
                    opacity: isDimmed ? 0.3 : 1,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
