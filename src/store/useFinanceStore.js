import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import initialTransactions from '../data/mockData';

const useFinanceStore = create(
  persist(
    (set, get) => ({
      // ── State ──────────────────────────────────────
      transactions: initialTransactions,
      role: 'admin',
      filters: {
        search: '',
        categories: [],
        type: '',
        dateRange: { from: '', to: '' },
      },
      toasts: [],

      // ── Role Actions ───────────────────────────────
      setRole: (role) => set({ role }),

      // ── Filter Actions ─────────────────────────────
      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        })),

      resetFilters: () =>
        set({
          filters: {
            search: '',
            categories: [],
            type: '',
            dateRange: { from: '', to: '' },
          },
        }),

      // ── Transaction Actions ────────────────────────
      addTransaction: (transaction) =>
        set((state) => {
          const maxId = state.transactions.reduce((max, t) => Math.max(max, t.id), 0);
          const newTransaction = { ...transaction, id: maxId + 1 };
          return { transactions: [newTransaction, ...state.transactions] };
        }),

      editTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      // ── Toast Actions ──────────────────────────────
      addToast: (toast) =>
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id: Date.now() }],
        })),

      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      // ── Computed / Getters ─────────────────────────
      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let filtered = [...transactions];

        // Search filter
        if (filters.search) {
          const query = filters.search.toLowerCase();
          filtered = filtered.filter(
            (t) =>
              t.description.toLowerCase().includes(query) ||
              t.merchant.toLowerCase().includes(query)
          );
        }

        // Category filter
        if (filters.categories.length > 0) {
          filtered = filtered.filter((t) => filters.categories.includes(t.category));
        }

        // Type filter
        if (filters.type) {
          filtered = filtered.filter((t) => t.type === filters.type);
        }

        // Date range filter
        if (filters.dateRange.from) {
          filtered = filtered.filter((t) => t.date >= filters.dateRange.from);
        }
        if (filters.dateRange.to) {
          filtered = filtered.filter((t) => t.date <= filters.dateRange.to);
        }

        return filtered;
      },

      getTotalIncome: () => {
        const { transactions } = get();
        return transactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
      },

      getTotalExpenses: () => {
        const { transactions } = get();
        return transactions
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
      },

      getBalance: () => {
        return get().getTotalIncome() - get().getTotalExpenses();
      },

      getSavingsRate: () => {
        const income = get().getTotalIncome();
        if (income === 0) return 0;
        return ((income - get().getTotalExpenses()) / income) * 100;
      },
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
      }),
    }
  )
);

export default useFinanceStore;
