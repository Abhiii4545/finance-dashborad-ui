import { useState, useMemo } from 'react';
import useFinanceStore from '../store/useFinanceStore';
import { computeInsights } from '../utils/computeInsights';
import TopCategoriesBar from '../components/Insights/TopCategoriesBar';
import MonthlyComparisonChart from '../components/Insights/MonthlyComparisonChart';
import InsightCard from '../components/Insights/InsightCard';

const PERIODS = ['All time', 'Last 3M', 'This Month', 'Last Month'];

export default function Insights() {
  const transactions = useFinanceStore((s) => s.transactions);
  
  // Dashboard-like Period filter for consistent UI
  const [period, setPeriod] = useState('All time');
  // Local state for cross-filtering from TopCategoriesBar to MonthlyComparisonChart
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredTransactions = useMemo(() => {
    if (period === 'All time') return transactions;
    const now = new Date();
    // Use first day of current month to determine precise natural months 
    // rather than exactly 30/90 calendar days back.
    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    
    return transactions.filter((t) => {
      const tDate = new Date(t.date);
      if (period === 'This Month') {
        return tDate >= startOfCurrentMonth;
      }
      if (period === 'Last Month') {
        return tDate >= startOfLastMonth && tDate < startOfCurrentMonth;
      }
      if (period === 'Last 3M') {
        const startOf3MonthsAgo = new Date(now.getFullYear(), now.getMonth() - 2, 1);
        return tDate >= startOf3MonthsAgo;
      }
      return true;
    });
  }, [transactions, period]);

  // Compute smart insights based on the selected period's data
  const insights = useMemo(() => computeInsights(filteredTransactions), [filteredTransactions]);

  // Reset selected category if period changes (avoids stuck filters if cat disappears)
  useMemo(() => {
    setSelectedCategory(null);
  }, [period]);

  return (
    <div className="page-transition max-w-7xl mx-auto flex flex-col min-h-[calc(100vh-120px)] relative">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-[28px] font-bold text-[#e2e8f0] font-sans">Insights</h1>
          <p className="text-[13px] text-white/30 mt-1">
            Analysis of your spending patterns <span className="text-cyan-400 font-medium">({period})</span>
          </p>
        </div>

        {/* Global Period Selector */}
        <div className="flex items-center bg-navy-800 p-1.5 rounded-[12px] border border-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-md">
          {PERIODS.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 sm:px-4 py-2 text-[11px] font-semibold rounded-lg transition-all duration-300 focus-ring ${
                period === p
                  ? 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 shadow-sm'
                  : 'text-white/40 hover:text-white/70 hover:bg-white/[0.04] border border-transparent'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 flex-1 items-stretch">
        <div className="lg:col-span-1 h-full">
          <TopCategoriesBar 
            transactions={filteredTransactions} 
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>
        <div className="lg:col-span-2 h-full">
          <MonthlyComparisonChart 
            transactions={filteredTransactions} 
            selectedCategory={selectedCategory}
            onClearCategory={() => setSelectedCategory(null)}
          />
        </div>
      </div>

      {/* Smart Insights Cards */}
      <div className="mb-6">
        <h2 className="text-[14px] font-semibold text-white/80 mb-5 font-sans flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-cyan-400/10 flex items-center justify-center border border-cyan-400/20">
            <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          Smart Insights
        </h2>

        {insights.length === 0 ? (
          <div className="card p-10 text-center flex flex-col items-center justify-center animate-fade-up">
            <svg className="w-12 h-12 text-white/10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-[13px] font-sans text-white/40 max-w-sm">Not enough data to generate smart actionable insights for the selected time period.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {insights.map((insight, i) => (
              <InsightCard key={`${insight.id}-${period}`} insight={insight} delay={i * 80} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
