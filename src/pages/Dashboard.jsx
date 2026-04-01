import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import useFinanceStore from '../store/useFinanceStore';
import SummaryCard from '../components/Dashboard/SummaryCard';
import BalanceTrendChart from '../components/Dashboard/BalanceTrendChart';
import SpendingDonutChart from '../components/Dashboard/SpendingDonutChart';
import RecentTransactions from '../components/Dashboard/RecentTransactions';
import QuickStats from '../components/Dashboard/QuickStats';
import { formatCurrency } from '../utils/formatCurrency';

const PERIODS = [
  { key: 'all', label: 'All Time' },
  { key: '3m', label: '3 Months' },
  { key: '1m', label: 'This Month' },
  { key: 'prev', label: 'Last Month' },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function filterByPeriod(transactions, period) {
  if (period === 'all') return transactions;
  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));
  if (sorted.length === 0) return [];

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed

  if (period === '1m') {
    // Use latest month in data
    const latestMonth = sorted[0].date.slice(0, 7);
    return transactions.filter((t) => t.date.startsWith(latestMonth));
  }
  if (period === 'prev') {
    const allMonths = [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort();
    if (allMonths.length < 2) return [];
    const prevMonth = allMonths[allMonths.length - 2];
    return transactions.filter((t) => t.date.startsWith(prevMonth));
  }
  if (period === '3m') {
    const allMonths = [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort();
    const last3 = allMonths.slice(-3);
    return transactions.filter((t) => last3.includes(t.date.slice(0, 7)));
  }
  return transactions;
}

export default function Dashboard() {
  const transactions = useFinanceStore((s) => s.transactions);
  const [period, setPeriod] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);
  const navigate = useNavigate();

  const filtered = useMemo(() => filterByPeriod(transactions, period), [transactions, period]);

  // Compute totals from filtered data
  const { totalIncome, totalExpenses, balance, savingsRate } = useMemo(() => {
    const inc = filtered.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const exp = filtered.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return {
      totalIncome: inc,
      totalExpenses: exp,
      balance: inc - exp,
      savingsRate: inc > 0 ? ((inc - exp) / inc) * 100 : 0,
    };
  }, [filtered]);

  // Compute MoM trends from filtered data
  const trends = useMemo(() => {
    const months = {};
    filtered.forEach((t) => {
      const month = t.date.slice(0, 7);
      if (!months[month]) months[month] = { income: 0, expense: 0 };
      if (t.type === 'income') months[month].income += t.amount;
      else months[month].expense += t.amount;
    });
    const sortedKeys = Object.keys(months).sort();
    if (sortedKeys.length < 2) return { income: 0, expense: 0, balance: 0, savings: 0 };

    const curr = months[sortedKeys[sortedKeys.length - 1]];
    const prev = months[sortedKeys[sortedKeys.length - 2]];

    const incTrend = prev.income > 0 ? ((curr.income - prev.income) / prev.income) * 100 : 0;
    const expTrend = prev.expense > 0 ? ((curr.expense - prev.expense) / prev.expense) * 100 : 0;
    const currSavings = curr.income - curr.expense;
    const prevSavings = prev.income - prev.expense;
    const savTrend = prevSavings !== 0 ? ((currSavings - prevSavings) / Math.abs(prevSavings)) * 100 : 0;
    const currBal = curr.income - curr.expense;
    const prevBal = prev.income - prev.expense;
    const balTrend = prevBal !== 0 ? ((currBal - prevBal) / Math.abs(prevBal)) * 100 : 0;
    return { income: incTrend, expense: expTrend, balance: balTrend, savings: savTrend };
  }, [filtered]);

  // Compute real sparkline data per card from filtered monthly data
  const sparklines = useMemo(() => {
    const months = {};
    filtered.forEach((t) => {
      const m = t.date.slice(0, 7);
      if (!months[m]) months[m] = { income: 0, expense: 0 };
      if (t.type === 'income') months[m].income += t.amount;
      else months[m].expense += t.amount;
    });
    const keys = Object.keys(months).sort();
    let running = 0;
    const balData = keys.map((k) => { running += months[k].income - months[k].expense; return { v: running }; });
    const incData = keys.map((k) => ({ v: months[k].income }));
    const expData = keys.map((k) => ({ v: months[k].expense }));
    const savData = keys.map((k) => {
      const inc = months[k].income;
      return { v: inc > 0 ? ((inc - months[k].expense) / inc) * 100 : 0 };
    });
    return { balance: balData, income: incData, expense: expData, savings: savData };
  }, [filtered]);

  // Detail breakdown for expanded card
  const cardDetail = useMemo(() => {
    if (!expandedCard) return null;
    const months = {};
    filtered.forEach((t) => {
      const m = t.date.slice(0, 7);
      if (!months[m]) months[m] = { income: 0, expense: 0, label: '' };
      months[m].label = t.date.slice(0, 7);
      if (t.type === 'income') months[m].income += t.amount;
      else months[m].expense += t.amount;
    });
    const keys = Object.keys(months).sort();
    let running = 0;
    return keys.map((k) => {
      running += months[k].income - months[k].expense;
      const val = expandedCard === 'default' ? running
        : expandedCard === 'income' ? months[k].income
        : expandedCard === 'expense' ? months[k].expense
        : months[k].income > 0 ? ((months[k].income - months[k].expense) / months[k].income * 100) : 0;
      return { month: k.slice(5), value: val };
    });
  }, [filtered, expandedCard]);

  const handleCardClick = (variant) => {
    setExpandedCard(expandedCard === variant ? null : variant);
  };

  return (
    <div className="page-transition max-w-7xl mx-auto">
      {/* Header with greeting + period selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <div>
          <h1 className="text-[28px] font-bold text-[#e2e8f0] font-sans">
            {getGreeting()} 👋
          </h1>
          <p className="text-[13px] text-white/30 mt-1">
            Here's your financial overview
            {period !== 'all' && <span className="text-cyan-400/60"> · {PERIODS.find(p => p.key === period)?.label}</span>}
          </p>
        </div>

        {/* Period selector */}
        <div className="flex items-center gap-1 bg-navy-800/80 border border-white/[0.06] rounded-lg p-0.5">
          {PERIODS.map((p) => (
            <button
              key={p.key}
              onClick={() => { setPeriod(p.key); setExpandedCard(null); }}
              className={`px-3 py-1.5 text-[11px] font-medium rounded-md transition-all duration-150 ${
                period === p.key
                  ? 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/15'
                  : 'text-white/35 hover:text-white/60 border border-transparent'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards — clickable */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-2">
        <SummaryCard
          title="Total Balance" value={balance} trend={trends.balance} variant="default" delay={0}
          sparklineData={sparklines.balance} onClick={() => handleCardClick('default')}
          isActive={expandedCard === 'default'}
        />
        <SummaryCard
          title="Total Income" value={totalIncome} trend={trends.income} variant="income" delay={80}
          sparklineData={sparklines.income} onClick={() => handleCardClick('income')}
          isActive={expandedCard === 'income'}
        />
        <SummaryCard
          title="Total Expenses" value={totalExpenses} trend={trends.expense} variant="expense" delay={160}
          sparklineData={sparklines.expense} onClick={() => handleCardClick('expense')}
          isActive={expandedCard === 'expense'}
        />
        <SummaryCard
          title="Savings Rate" value={savingsRate} trend={trends.savings} variant="savings" delay={240}
          sparklineData={sparklines.savings} onClick={() => handleCardClick('savings')}
          isActive={expandedCard === 'savings'}
        />
      </div>

      {/* Expanded Card Detail Strip */}
      {expandedCard && cardDetail && (
        <div className="card p-4 mb-5 animate-fade-up overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] text-white/40 uppercase tracking-[0.08em] font-semibold">
              Monthly Breakdown · {expandedCard === 'default' ? 'Balance' : expandedCard === 'income' ? 'Income' : expandedCard === 'expense' ? 'Expenses' : 'Savings Rate'}
            </p>
            <button onClick={() => setExpandedCard(null)} className="text-white/20 hover:text-white/40 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex items-end gap-3 h-16">
            {cardDetail.map((d, i) => {
              const max = Math.max(...cardDetail.map(x => Math.abs(x.value)), 1);
              const pct = (Math.abs(d.value) / max) * 100;
              const borderColor = { default: '#00d4ff', income: '#7c3aed', expense: '#ef4444', savings: '#10b981' }[expandedCard];
              return (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1 animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="text-[10px] font-mono text-white/40 tracking-[-0.02em]">
                    {expandedCard === 'savings' ? `${d.value.toFixed(0)}%` : formatCurrency(d.value)}
                  </span>
                  <div className="w-full bg-white/[0.04] rounded-sm overflow-hidden" style={{ height: '32px' }}>
                    <div
                      className="w-full rounded-sm transition-all duration-700 ease-out"
                      style={{ height: `${pct}%`, backgroundColor: borderColor, opacity: 0.6, marginTop: 'auto' }}
                    />
                  </div>
                  <span className="text-[9px] text-white/25 font-mono uppercase">{d.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!expandedCard && <div className="mb-5" />}

      {/* Quick Stats */}
      <QuickStats transactions={filtered} />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <BalanceTrendChart transactions={filtered} />
        <SpendingDonutChart transactions={filtered} selectedCategory={selectedCategory} onCategorySelect={setSelectedCategory} />
      </div>

      {/* Recent Transactions — filtered by donut selection */}
      <RecentTransactions transactions={filtered} filterCategory={selectedCategory} onClearFilter={() => setSelectedCategory(null)} />
    </div>
  );
}
