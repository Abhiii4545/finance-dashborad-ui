import { useState, useEffect, useRef } from 'react';
import useFinanceStore from '../../store/useFinanceStore';
import { categories } from '../../data/mockData';

export default function TransactionFilters() {
  const filters = useFinanceStore((s) => s.filters);
  const setFilters = useFinanceStore((s) => s.setFilters);
  const resetFilters = useFinanceStore((s) => s.resetFilters);
  const [showCategories, setShowCategories] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setShowCategories(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleCategory = (cat) => {
    const current = filters.categories || [];
    const updated = current.includes(cat) ? current.filter((c) => c !== cat) : [...current, cat];
    setFilters({ categories: updated });
  };

  const setQuickFilter = (days) => {
    if (!days) {
      setFilters({ dateRange: { from: '', to: '' }});
      return;
    }
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    
    setFilters({ 
      dateRange: { 
        from: start.toISOString().split('T')[0], 
        to: end.toISOString().split('T')[0] 
      } 
    });
  };

  const hasActiveFilters =
    filters.search ||
    (filters.categories && filters.categories.length > 0) ||
    filters.type ||
    filters.dateRange.from ||
    filters.dateRange.to;

  const inputClass = `w-full bg-navy-800 border border-white/[0.06] text-white/80 text-[12px] rounded-lg pl-9 pr-4 py-2
    placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 focus:border-cyan-400/40 transition-colors font-sans`;

  const selectClass = `appearance-none bg-navy-800 border border-white/[0.06] text-white/60 text-[12px] rounded-lg px-3 py-2
    focus:outline-none focus:ring-2 focus:ring-cyan-400/20 focus:border-cyan-400/40 transition-colors outline-none cursor-pointer w-full lg:w-auto hover:bg-navy-700/50`;

  return (
    <div className="card p-4 mb-6 relative overflow-visible shadow-lg">
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1 group">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            id="search-transactions"
            type="text"
            placeholder="Search merchant or description…"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className={inputClass}
          />
        </div>

        {/* Category Multi-Select */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="category-filter"
            onClick={() => setShowCategories(!showCategories)}
            className={`flex items-center justify-between gap-2 bg-navy-800 border text-[12px] rounded-lg px-3 py-2 w-full lg:w-40 transition-colors focus-ring
              ${showCategories || (filters.categories && filters.categories.length > 0) ? 'border-cyan-400/40 text-cyan-400' : 'border-white/[0.06] text-white/60 hover:bg-navy-700/50'}`}
          >
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span>Category</span>
            </div>
            {filters.categories && filters.categories.length > 0 ? (
              <span className="bg-cyan-400/20 text-cyan-400 text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {filters.categories.length}
              </span>
            ) : (
              <svg className={`w-3.5 h-3.5 opacity-50 transition-transform duration-200 ${showCategories ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>

          {showCategories && (
            <div className="absolute top-[calc(100%+6px)] left-0 w-56 bg-navy-800 border border-white/[0.1] rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] z-50 p-1.5 max-h-64 overflow-y-auto animate-fade-up origin-top text-white">
              {categories.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-3 px-2.5 py-2 hover:bg-white/[0.05] rounded-md cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={filters.categories?.includes(cat) || false}
                    onChange={() => toggleCategory(cat)}
                    className="custom-checkbox focus-ring"
                  />
                  <span className="text-[12px] font-sans flex-1">{cat}</span>
                </label>
              ))}
              {filters.categories && filters.categories.length > 0 && (
                <div className="pt-1.5 mt-1.5 border-t border-white/[0.06] px-1">
                  <button 
                    onClick={() => setFilters({ categories: [] })}
                    className="w-full text-left text-[11px] text-cyan-400 hover:text-cyan-300 p-1.5 transition-colors focus-ring rounded"
                  >
                    Clear selection
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Type Filter */}
        <select
          id="type-filter"
          value={filters.type}
          onChange={(e) => setFilters({ type: e.target.value })}
          className={selectClass}
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Date Filter section */}
        <div className="flex bg-navy-800 border border-white/[0.06] rounded-lg p-0.5 overflow-hidden">
          <input
            id="date-from"
            type="date"
            value={filters.dateRange.from}
            onChange={(e) => setFilters({ dateRange: { ...filters.dateRange, from: e.target.value } })}
            className={`bg-transparent outline-none text-white/70 text-[11px] px-2 py-1.5 w-28 focus-ring rounded-md 
              ${filters.dateRange.from ? 'text-white' : 'text-white/40'}`}
          />
          <span className="flex items-center px-1 text-white/20 text-[10px]">to</span>
          <input
            id="date-to"
            type="date"
            value={filters.dateRange.to}
            onChange={(e) => setFilters({ dateRange: { ...filters.dateRange, to: e.target.value } })}
            className={`bg-transparent outline-none text-white/70 text-[11px] px-2 py-1.5 w-28 focus-ring rounded-md
              ${filters.dateRange.to ? 'text-white' : 'text-white/40'}`}
          />
        </div>
      </div>
      
      {/* Quick Filters & Active Tag row */}
      <div className="flex flex-wrap items-center justify-between mt-3 gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-white/30 font-semibold uppercase tracking-[0.05em] mr-1">Quick:</span>
          {['7', '30'].map(days => (
            <button
              key={days}
              onClick={() => setQuickFilter(parseInt(days))}
              className="text-[10px] text-white/50 hover:text-white px-2 py-1 bg-white/[0.03] hover:bg-white/[0.08] rounded transition-colors focus-ring"
            >
              Last {days}d
            </button>
          ))}
          <button
            onClick={() => setQuickFilter(null)}
            className="text-[10px] text-white/40 hover:text-white px-2 py-1 transition-colors focus-ring rounded"
          >
            All time
          </button>
        </div>

        {/* Reset */}
        {hasActiveFilters && (
          <button
            id="reset-filters"
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-[11px] text-cyan-400 hover:text-cyan-300 font-medium px-2.5 py-1.5 rounded-md bg-cyan-400/10 hover:bg-cyan-400/15 transition-colors shrink-0 focus-ring"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
