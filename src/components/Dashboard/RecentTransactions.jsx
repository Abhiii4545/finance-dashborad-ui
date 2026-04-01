import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';

export default function RecentTransactions({ transactions, filterCategory, onClearFilter }) {
  const navigate = useNavigate();

  const sorted = useMemo(() => {
    let txns = [...transactions].sort((a, b) => b.date.localeCompare(a.date));
    if (filterCategory) {
      txns = txns.filter((t) => t.category === filterCategory && t.type === 'expense');
    }
    return txns.slice(0, 8);
  }, [transactions, filterCategory]);

  const totalFiltered = filterCategory
    ? transactions.filter((t) => t.category === filterCategory && t.type === 'expense').length
    : transactions.length;

  if (sorted.length === 0) {
    return (
      <div className="card p-5">
        <h3 className="text-[13px] font-semibold text-white/70 mb-4 font-sans">Recent Transactions</h3>
        <p className="text-[12px] text-white/30 text-center py-8">
          {filterCategory ? `No ${filterCategory} transactions found.` : 'No transactions yet.'}
        </p>
        {filterCategory && (
          <div className="text-center">
            <button onClick={onClearFilter} className="text-[11px] text-cyan-400 hover:text-cyan-300 transition-colors">
              Clear filter
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="card p-5 animate-fade-up" style={{ animationDelay: '400ms' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-[13px] font-semibold text-white/70 font-sans">
            {filterCategory ? `${filterCategory} Transactions` : 'Recent Transactions'}
          </h3>
          {filterCategory && (
            <button
              onClick={onClearFilter}
              className="text-[10px] text-cyan-400 hover:text-cyan-300 font-medium bg-cyan-400/5 px-2 py-0.5 rounded-full transition-colors"
            >
              ✕ Clear
            </button>
          )}
          <span className="text-[10px] text-white/20 font-mono">{totalFiltered} total</span>
        </div>
        <button
          onClick={() => navigate('/transactions')}
          className="text-[11px] text-white/30 hover:text-cyan-400 transition-colors font-medium flex items-center gap-1 group"
        >
          View all
          <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="space-y-0.5">
        {sorted.map((t, i) => (
          <div
            key={t.id}
            className="flex items-center justify-between py-2.5 px-3 rounded-md hover:bg-white/[0.02] transition-colors duration-150 animate-slide-in cursor-default group"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                t.type === 'income' ? 'bg-green-400' : 'bg-red-400'
              }`} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-white/70 font-sans truncate group-hover:text-white/90 transition-colors">{t.merchant}</p>
                <p className="text-[11px] text-white/25 font-sans">
                  {format(parseISO(t.date), 'dd MMM')} · {t.category}
                </p>
              </div>
            </div>
            <span className={`text-[13px] font-mono font-semibold shrink-0 ml-3 tracking-[-0.02em] ${
              t.type === 'income' ? 'text-green-400' : 'text-red-400'
            }`}>
              {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
