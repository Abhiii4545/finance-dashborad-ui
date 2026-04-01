import { useMemo } from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

export default function QuickStats({ transactions }) {
  const stats = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const incomes = transactions.filter((t) => t.type === 'income');

    // Average daily spend
    const uniqueDays = [...new Set(expenses.map((t) => t.date))].length;
    const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);
    const avgDailySpend = uniqueDays > 0 ? totalExpense / uniqueDays : 0;

    // Busiest expense category
    const catTotals = {};
    expenses.forEach((t) => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
    const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];

    // Total transactions count
    const txCount = transactions.length;

    // Largest single expense
    const largest = expenses.length > 0 ? expenses.reduce((max, t) => t.amount > max.amount ? t : max, expenses[0]) : null;

    // Income vs Expense ratio
    const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);
    const ratio = totalExpense > 0 ? (totalIncome / totalExpense).toFixed(1) : '∞';

    return { avgDailySpend, topCat, txCount, largest, ratio };
  }, [transactions]);

  const items = [
    { label: 'Avg. Daily Spend', value: formatCurrency(Math.round(stats.avgDailySpend)), color: 'text-red-400' },
    { label: 'Top Category', value: stats.topCat ? stats.topCat[0] : '—', color: 'text-cyan-400' },
    { label: 'Transactions', value: stats.txCount.toString(), color: 'text-white/70' },
    { label: 'Largest Expense', value: stats.largest ? formatCurrency(stats.largest.amount) : '—', sub: stats.largest?.merchant, color: 'text-amber-400' },
    { label: 'Income:Expense', value: `${stats.ratio}x`, color: 'text-green-400' },
  ];

  return (
    <div className="flex items-stretch gap-3 mb-5 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
      {items.map((item, i) => (
        <div
          key={item.label}
          className="card flex-shrink-0 flex-1 min-w-[140px] px-4 py-3 animate-fade-up"
          style={{ animationDelay: `${(i + 1) * 60}ms` }}
        >
          <p className="text-[9px] text-white/25 uppercase tracking-[0.1em] font-semibold mb-1">{item.label}</p>
          <p className={`text-[14px] font-mono font-semibold tracking-[-0.02em] ${item.color}`}>
            {item.value}
          </p>
          {item.sub && (
            <p className="text-[10px] text-white/20 truncate mt-0.5">{item.sub}</p>
          )}
        </div>
      ))}
    </div>
  );
}
