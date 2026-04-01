# TapNGo Finance Dashboard

A premium, production-quality Finance Dashboard built with React and Tailwind CSS. Features a "dark luxury terminal" aesthetic inspired by Bloomberg Terminal meets Linear.app.

![Dashboard Preview](./preview.png)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

---

## ✨ Features

### Dashboard Overview
- **4 Summary Cards** with animated count-up on mount (Total Balance, Income, Expenses, Savings Rate)
- **MoM % change** with color-coded trend arrows
- **Balance Trend** — Area chart showing cumulative balance (Jan–Apr 2025)
- **Spending Breakdown** — Interactive donut chart by category
- **Recent Transactions** — Last 5 transactions mini-list

### Transactions
- Full sortable table with Date, Merchant, Category, Type badge, and Amount
- **Search** by merchant or description
- **Filters**: Multi-select category dropdown, income/expense type, date range
- **Sort** by Date or Amount (asc/desc)
- **Pagination** (10 per page)
- Color-coded amounts: green for income, red for expense
- **CSV Export** — Download filtered transactions
- Empty state illustration when no results

### Insights
- **Top 5 spending categories** with animated progress bars
- **Monthly comparison** bar chart (income vs expenses per month)
- **Smart insight cards** — dynamically computed:
  - Category spending trends (MoM % change)
  - Highest single expense
  - Best savings month
  - Average daily spending
  - Income trend analysis

### Role-Based Access Control
- **Role switcher** in the navbar (Admin / Viewer)
- **Viewer**: Read-only. Add/Edit/Delete buttons are hidden.
- **Admin**: Full CRUD access with modal forms
- Role badge displayed in the navbar

### State Management
- **Zustand** store with `persist` middleware
- Transactions and selected role persist across page refresh via `localStorage`

### UX Polish
- Collapsible sidebar navigation with active route highlighting
- Responsive: mobile, tablet, and desktop
- Smooth page transitions (CSS fade)
- Loading skeletons on chart mount
- Custom toast notifications on add/edit/delete
- Dark mode only
- Keyboard accessible forms (Tab/Enter/Escape)

---

## 🏗️ Tech Stack

| Technology | Purpose |
|---|---|
| **React** | UI framework (functional components + hooks) |
| **Tailwind CSS v4** | Utility-first styling with custom dark theme |
| **Recharts** | Responsive charts (Area, Pie, Bar) |
| **Zustand** | Lightweight global state management |
| **date-fns** | Date formatting and parsing |
| **React Router** | Client-side navigation |

### Why these choices?

- **React**: Industry standard for interactive SPAs. Hooks provide clean, readable state logic.
- **Tailwind CSS**: Utility-first approach enables rapid styling without context-switching to separate CSS files. The `@theme` directive in v4 gives us custom design tokens.
- **Recharts**: Built on D3, fully composable with React, supports `ResponsiveContainer` out of the box.
- **Zustand**: Minimal boilerplate vs Redux. Built-in `persist` middleware for localStorage. No providers needed.
- **date-fns**: Tree-shakeable, lightweight alternative to Moment.js.

---

## 🎨 Design Decisions

1. **Dark Luxury Terminal Aesthetic**: Navy/charcoal base (#0a0f1e) with electric cyan (#00d4ff) and green (#00ffaa) accents. Inspired by Bloomberg Terminal and Linear.app.

2. **Typography**: "DM Mono" for all numeric/financial data to evoke a terminal feel. "Sora" for UI labels and headings for clean readability.

3. **Glass Morphism Cards**: Semi-transparent backgrounds with backdrop blur and subtle cyan borders create depth without clutter.

4. **Grid Background Texture**: Subtle 40px grid lines reinforce the "technical dashboard" identity.

5. **Indian Currency Format**: All amounts use the Indian numbering system (₹1,20,000) with proper comma grouping.

6. **No Purple / No White Backgrounds**: Deliberately avoided to stay true to the dark fintech aesthetic.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   │   └── Layout.jsx
│   ├── Dashboard/
│   │   ├── SummaryCard.jsx
│   │   ├── BalanceTrendChart.jsx
│   │   ├── SpendingDonutChart.jsx
│   │   └── RecentTransactions.jsx
│   ├── Transactions/
│   │   ├── TransactionTable.jsx
│   │   ├── TransactionFilters.jsx
│   │   ├── TransactionModal.jsx
│   │   └── TransactionRow.jsx
│   ├── Insights/
│   │   ├── InsightCard.jsx
│   │   ├── MonthlyComparisonChart.jsx
│   │   └── TopCategoriesBar.jsx
│   └── UI/
│       ├── Badge.jsx
│       ├── Toast.jsx
│       ├── Modal.jsx
│       ├── Skeleton.jsx
│       └── EmptyState.jsx
├── store/
│   └── useFinanceStore.js
├── data/
│   └── mockData.js
├── utils/
│   ├── computeInsights.js
│   ├── formatCurrency.js
│   └── exportCSV.js
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   └── Insights.jsx
├── App.jsx
└── main.jsx
```

---

## 🔄 Role Switching

1. Click the dropdown in the **top-right corner** of the navbar.
2. Switch between **Admin** and **Viewer**.
3. **Admin** mode reveals Add/Edit/Delete controls on the Transactions page.
4. **Viewer** mode hides all mutation controls — read-only access.
5. The selected role persists across page refresh.

---

## 📝 License

MIT
