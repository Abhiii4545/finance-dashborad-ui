import { useEffect, useState, useRef, useMemo } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';

export default function SummaryCard({ title, value, trend, trendLabel, variant = 'default', delay = 0, sparklineData, onClick, isActive }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const animationRef = useRef(null);
  const prevValueRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  // Animate from previous value to new value (re-triggers when value changes)
  useEffect(() => {
    if (!isVisible) return;
    const duration = 800;
    const startTime = performance.now();
    const startValue = prevValueRef.current;
    const endValue = value;
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(startValue + (endValue - startValue) * eased);
      if (progress < 1) animationRef.current = requestAnimationFrame(animate);
      else prevValueRef.current = endValue;
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current); };
  }, [value, isVisible]);

  const borderColor = {
    default: '#00d4ff',
    income: '#7c3aed',
    expense: '#ef4444',
    savings: '#10b981',
  }[variant];

  const trendBg = trend > 0
    ? 'bg-[rgba(16,185,129,0.12)] text-green-400'
    : trend < 0
    ? 'bg-[rgba(239,68,68,0.12)] text-red-400'
    : 'bg-white/[0.04] text-white/40';

  const trendArrow = trend > 0 ? '↑' : trend < 0 ? '↓' : '→';

  const formattedValue = variant === 'savings'
    ? `${Math.round(displayValue)}%`
    : formatCurrency(Math.round(displayValue));

  const sparkData = useMemo(() => {
    if (sparklineData && sparklineData.length > 0) return sparklineData;
    const base = value * 0.7;
    return Array.from({ length: 7 }, (_, i) => ({
      v: base + (value * 0.3 * (i / 6)) + (Math.sin(i * 1.5) * value * 0.05),
    }));
  }, [value, sparklineData]);

  return (
    <div
      onClick={onClick}
      className={`card p-5 transition-all duration-200 cursor-pointer group
        ${isActive ? 'border-white/[0.15] ring-1 ring-cyan-400/10' : 'hover:border-white/[0.1]'}
        ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
      style={{
        animationDelay: `${delay}ms`,
        borderLeftWidth: '3px',
        borderLeftColor: borderColor,
      }}
    >
      {/* Label */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.12em] font-sans">
          {title}
        </p>
        <div className={`w-5 h-5 flex items-center justify-center rounded-md transition-all duration-150 ${isActive ? 'bg-cyan-400/10 rotate-45' : 'bg-white/[0.03] group-hover:bg-white/[0.06]'}`}>
          <svg className={`w-2.5 h-2.5 transition-colors ${isActive ? 'text-cyan-400' : 'text-white/20'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </div>

      {/* Value */}
      <p className="text-2xl font-semibold text-[#e2e8f0] font-mono tracking-[-0.02em] mb-2">
        {formattedValue}
      </p>

      {/* Trend pill */}
      {trend != null && (
        <div className="flex items-center gap-2 mb-3">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold font-mono ${trendBg}`}>
            {trendArrow} {Math.abs(trend).toFixed(1)}%
          </span>
          <span className="text-[10px] text-white/25">{trendLabel || 'vs last month'}</span>
        </div>
      )}

      {/* Sparkline */}
      <div className="h-8 -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sparkData}>
            <Line
              type="monotone"
              dataKey="v"
              stroke={borderColor}
              strokeWidth={1.5}
              dot={false}
              strokeOpacity={isActive ? 0.9 : 0.5}
              isAnimationActive={true}
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
