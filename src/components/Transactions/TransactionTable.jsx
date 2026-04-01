import { useState, useMemo } from 'react';
import useFinanceStore from '../../store/useFinanceStore';
import TransactionRow from './TransactionRow';
import EmptyState from '../UI/EmptyState';

export default function TransactionTable({ onEdit, searchQuery, onRowClick }) {
  const getFilteredTransactions = useFinanceStore((s) => s.getFilteredTransactions);
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction);
  const addToast = useFinanceStore((s) => s.addToast);
  const role = useFinanceStore((s) => s.role);
  
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState(new Set());
  
  const perPage = 10;
  const filtered = getFilteredTransactions();

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortField === 'date') cmp = a.date.localeCompare(b.date);
      else if (sortField === 'amount') cmp = a.amount - b.amount;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortField, sortDir]);

  // Find max amount to calculate relative bar widths in rows
  const maxAmount = useMemo(() => {
    return sorted.reduce((max, t) => Math.max(max, t.amount), 0);
  }, [sorted]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  // Reset page and selection when filters change
  useMemo(() => { 
    setPage(1); 
    setSelectedIds(new Set());
  }, [filtered.length]);

  const handleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortDir('desc'); }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
      addToast({ type: 'success', message: 'Transaction deleted' });
      setSelectedIds(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return;
    if (window.confirm(`Delete ${selectedIds.size} selected transactions?`)) {
      selectedIds.forEach(id => deleteTransaction(id));
      addToast({ type: 'success', message: `Deleted ${selectedIds.size} transactions` });
      setSelectedIds(new Set());
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === paginated.length && paginated.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginated.map(t => t.id)));
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) {
      return (
        <svg className="w-3 h-3 text-white/15 group-hover:text-white/40 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    return (
      <svg className="w-3 h-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
          d={sortDir === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
      </svg>
    );
  };

  if (sorted.length === 0) {
    return <EmptyState title="No transactions found" message="Try adjusting your search or filter criteria." />;
  }

  const thClass = "text-left py-3 px-4 text-[10px] font-semibold text-white/35 uppercase tracking-[0.1em] font-sans";
  const allSelectedOnPage = paginated.length > 0 && selectedIds.size === paginated.length;

  return (
    <div>
      {/* Bulk Action Bar */}
      {selectedIds.size > 0 && role === 'admin' && (
        <div className="flex items-center justify-between bg-cyan-400/10 border border-cyan-400/20 rounded-lg p-3 mb-4 animate-fade-up">
          <p className="text-[12px] text-white/80 font-sans">
            <span className="font-semibold text-cyan-400">{selectedIds.size}</span> transactions selected
          </p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setSelectedIds(new Set())}
              className="text-[11px] text-white/40 hover:text-white/70 px-2 py-1 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 text-[11px] font-semibold text-white bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-md transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete Selected
            </button>
          </div>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.01]">
                <th className="py-3 px-4 w-10">
                  {role === 'admin' && (
                    <input 
                      type="checkbox" 
                      className="custom-checkbox focus-ring"
                      checked={allSelectedOnPage}
                      onChange={toggleSelectAll}
                      title="Select all on page"
                    />
                  )}
                </th>
                <th className={thClass}>
                  <button onClick={() => handleSort('date')} className="flex items-center gap-1.5 hover:text-white/60 transition-colors group focus-ring rounded-sm">
                    Date <SortIcon field="date" />
                  </button>
                </th>
                <th className={thClass}>Merchant</th>
                <th className={thClass}>Category</th>
                <th className={thClass}>Type</th>
                <th className={`${thClass} !text-right`}>
                  <button onClick={() => handleSort('amount')} className="flex items-center gap-1.5 hover:text-white/60 transition-colors ml-auto group focus-ring rounded-sm">
                    Amount <SortIcon field="amount" />
                  </button>
                </th>
                <th className={`${thClass} !text-right w-16`}></th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((t, i) => (
                <TransactionRow
                  key={t.id}
                  transaction={t}
                  onEdit={(txn) => {
                    // Prevent row click if clicking edit
                    onEdit(txn);
                  }}
                  onDelete={handleDelete}
                  isEven={i % 2 === 1}
                  isSelected={selectedIds.has(t.id)}
                  onToggleSelect={toggleSelect}
                  maxAmount={maxAmount}
                  searchQuery={searchQuery}
                  onRowClick={onRowClick}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 px-1">
          <p className="text-[11px] text-white/25 font-mono">
            Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, sorted.length)} of {sorted.length}
          </p>
          <div className="flex items-center gap-1 bg-navy-800/50 p-1 border border-white/[0.03] rounded-lg">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-2.5 py-1 text-[11px] text-white/40 rounded-md hover:bg-white/[0.06] hover:text-white/70 disabled:opacity-20 disabled:cursor-not-allowed transition-colors font-medium focus-ring"
            >
              Prev
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              // Simple pagination logic to avoid showing too many numbers
              if (totalPages > 7) {
                if (p !== 1 && p !== totalPages && Math.abs(p - page) > 1) {
                  if (p === 2 || p === totalPages - 1) return <span key={p} className="text-white/20 px-1">...</span>;
                  return null;
                }
              }
              
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 text-[11px] rounded-md transition-colors font-medium focus-ring ${
                    p === page
                      ? 'bg-cyan-400/15 text-cyan-400 border border-cyan-400/20'
                      : 'text-white/40 hover:bg-white/[0.06] hover:text-white/70 border border-transparent'
                  }`}
                >
                  {p}
                </button>
              )
            })}
            
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-2.5 py-1 text-[11px] text-white/40 rounded-md hover:bg-white/[0.06] hover:text-white/70 disabled:opacity-20 disabled:cursor-not-allowed transition-colors font-medium focus-ring"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
