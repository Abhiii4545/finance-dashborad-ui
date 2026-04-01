import { useState, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import useFinanceStore from '../store/useFinanceStore';
import TransactionFilters from '../components/Transactions/TransactionFilters';
import TransactionTable from '../components/Transactions/TransactionTable';
import TransactionModal from '../components/Transactions/TransactionModal';
import Badge from '../components/UI/Badge';
import { exportToCSV } from '../utils/exportCSV';
import { formatCurrency } from '../utils/formatCurrency';

export default function Transactions() {
  const role = useFinanceStore((s) => s.role);
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const editTransaction = useFinanceStore((s) => s.editTransaction);
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction);
  const addToast = useFinanceStore((s) => s.addToast);
  const getFilteredTransactions = useFinanceStore((s) => s.getFilteredTransactions);
  const filters = useFinanceStore((s) => s.filters);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  
  // Row Slide-out Panel State
  const [selectedRow, setSelectedRow] = useState(null);

  const filteredData = getFilteredTransactions();

  // Compute stats for current filtered view
  const { totalIn, totalOut, count, diff } = useMemo(() => {
    let inc = 0, exp = 0;
    filteredData.forEach(t => {
      if (t.type === 'income') inc += t.amount;
      else exp += t.amount;
    });
    return { 
      totalIn: inc, 
      totalOut: exp, 
      count: filteredData.length,
      diff: inc - exp
    };
  }, [filteredData]);

  const handleAdd = () => { setEditingTransaction(null); setModalOpen(true); };
  
  const handleEdit = (transaction) => { 
    setSelectedRow(null); // close detail panel if open
    setEditingTransaction(transaction); 
    setModalOpen(true); 
  };

  const handleSubmit = (formData) => {
    if (editingTransaction) {
      editTransaction(editingTransaction.id, formData);
      addToast({ type: 'success', message: 'Transaction updated' });
    } else {
      addTransaction(formData);
      addToast({ type: 'success', message: 'Transaction added' });
    }
  };

  const handleExportCSV = () => {
    if (filteredData.length === 0) return;
    exportToCSV(filteredData, `transactions_${new Date().toISOString().split('T')[0]}.csv`);
    addToast({ type: 'info', message: `Exported ${filteredData.length} records` });
  };

  const handleRowClick = (transaction) => {
    setSelectedRow(transaction);
  };

  const handleDeleteFromPanel = (id) => {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(id);
      addToast({ type: 'success', message: 'Transaction deleted' });
      setSelectedRow(null);
    }
  };

  return (
    <div className="page-transition max-w-7xl mx-auto flex gap-6 relative">
      <div className={`flex-1 transition-all duration-300 ${selectedRow ? 'lg:pr-[320px]' : ''}`}>
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-[28px] font-bold text-[#e2e8f0] font-sans">Transactions</h1>
            <p className="text-[13px] text-white/30 mt-1">
              {role === 'viewer' ? 'Viewing transactions · Read only' : 'Manage and track your financial activity'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="export-csv"
              disabled={filteredData.length === 0}
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-3.5 py-2.5 text-[12px] font-medium text-white/50 bg-navy-800 border border-white/[0.06] rounded-xl hover:border-white/[0.12] hover:text-white/80 hover:bg-white/[0.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed focus-ring"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export
            </button>

            {role === 'admin' && (
              <button
                id="add-transaction"
                onClick={handleAdd}
                className="flex items-center gap-2 px-4 py-2.5 text-[12px] font-bold text-navy-900 bg-cyan-400 rounded-xl hover:bg-cyan-500 transition-colors shadow-[0_0_15px_rgba(0,212,255,0.3)] focus-ring"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add New
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Summary Stats Strip based on current filter */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          <div className="bg-navy-800/40 border border-white/[0.04] p-3 rounded-lg flex flex-col justify-center">
            <span className="text-[10px] text-white/30 uppercase tracking-[0.08em] font-semibold mb-1">Records</span>
            <span className="text-[16px] text-white/80 font-mono font-medium">{count}</span>
          </div>
          <div className="bg-green-400/5 border border-green-400/10 p-3 rounded-lg flex flex-col justify-center">
            <span className="text-[10px] text-green-400/50 uppercase tracking-[0.08em] font-semibold mb-1">Total In</span>
            <span className="text-[16px] text-green-400 font-mono font-medium">{formatCurrency(totalIn)}</span>
          </div>
          <div className="bg-red-400/5 border border-red-400/10 p-3 rounded-lg flex flex-col justify-center">
            <span className="text-[10px] text-red-400/50 uppercase tracking-[0.08em] font-semibold mb-1">Total Out</span>
            <span className="text-[16px] text-red-400 font-mono font-medium">-{formatCurrency(totalOut)}</span>
          </div>
          <div className="bg-cyan-400/5 border border-cyan-400/10 p-3 rounded-lg flex flex-col justify-center">
            <span className="text-[10px] text-cyan-400/50 uppercase tracking-[0.08em] font-semibold mb-1">Net Diff</span>
            <span className="text-[16px] text-cyan-400 font-mono font-medium">{diff > 0 ? '+' : ''}{formatCurrency(diff)}</span>
          </div>
        </div>

        <TransactionFilters />
        
        <TransactionTable 
          onEdit={handleEdit} 
          searchQuery={filters.search} // Pass down for text highlighting
          onRowClick={handleRowClick}
        />

        <TransactionModal
          isOpen={modalOpen}
          onClose={() => { setModalOpen(false); setEditingTransaction(null); }}
          onSubmit={handleSubmit}
          transaction={editingTransaction}
        />
      </div>

      {/* Slide-out Detail Panel (Desktop) */}
      {selectedRow && (
        <div className="hidden lg:block fixed top-24 bottom-6 right-6 w-[300px] bg-navy-800 border-l border-white/[0.08] shadow-2xl rounded-xl custom-scrollbar overflow-y-auto px-5 py-6 panel-enter z-10 card">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[14px] font-bold text-white/80 font-sans">Details</h2>
            <button 
              onClick={() => setSelectedRow(null)}
              className="p-1.5 rounded-md hover:bg-white/[0.06] text-white/30 hover:text-white/60 transition-colors focus-ring"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex flex-col items-center justify-center p-6 bg-navy-900/50 border border-white/[0.04] rounded-xl mb-6">
            <Badge variant={selectedRow.type} className="mb-4">
              {selectedRow.type === 'income' ? 'Income' : 'Expense'}
            </Badge>
            <p className={`text-[32px] font-mono tracking-[-0.04em] font-bold ${
              selectedRow.type === 'income' ? 'text-green-400' : 'text-red-400'
            }`}>
              {selectedRow.type === 'income' ? '+' : '-'}{formatCurrency(selectedRow.amount)}
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-[10px] text-white/30 uppercase tracking-[0.08em] font-semibold mb-1">Merchant</p>
              <p className="text-[14px] text-white/90 font-sans break-words">{selectedRow.merchant}</p>
            </div>
            
            <div>
              <p className="text-[10px] text-white/30 uppercase tracking-[0.08em] font-semibold mb-1">Date</p>
              <p className="text-[13px] text-white/70 font-mono">{format(parseISO(selectedRow.date), 'EEEE, dd MMMM yyyy')}</p>
            </div>

            <div>
              <p className="text-[10px] text-white/30 uppercase tracking-[0.08em] font-semibold mb-1">Category</p>
              <p className="inline-flex items-center text-[13px] px-2.5 py-1 bg-white/[0.04] border border-white/[0.06] rounded-md text-white/70">
                {selectedRow.category}
              </p>
            </div>

            <div>
              <p className="text-[10px] text-white/30 uppercase tracking-[0.08em] font-semibold mb-1">Description</p>
              <p className="text-[13px] text-white/70 font-sans leading-relaxed bg-navy-900/40 p-3 rounded-lg border border-white/[0.03]">
                {selectedRow.description || 'No description provided.'}
              </p>
            </div>
          </div>

          {role === 'admin' && (
             <div className="mt-8 pt-6 border-t border-white/[0.06] flex gap-2">
              <button
                onClick={() => handleEdit(selectedRow)}
                className="flex-1 py-2 bg-cyan-400/10 text-cyan-400 hover:bg-cyan-400/20 text-[12px] font-semibold rounded-lg transition-colors focus-ring"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteFromPanel(selectedRow.id)}
                className="flex-1 py-2 bg-red-400/10 text-red-500 hover:bg-red-400/20 text-[12px] font-semibold rounded-lg transition-colors focus-ring"
              >
                Delete
              </button>
             </div>
          )}
        </div>
      )}
    </div>
  );
}
