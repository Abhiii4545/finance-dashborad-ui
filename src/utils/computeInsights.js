import { format, parseISO } from 'date-fns';

/**
 * Compute smart insights from transaction data.
 * Returns an array of insight objects with title, description, type, and value.
 */
export function computeInsights(transactions) {
  if (!transactions || transactions.length === 0) return [];

  const insights = [];
  const months = {};

  // Group transactions by month
  transactions.forEach((t) => {
    const monthKey = format(parseISO(t.date), 'yyyy-MM');
    if (!months[monthKey]) {
      months[monthKey] = { income: 0, expense: 0, categories: {} };
    }
    if (t.type === 'income') {
      months[monthKey].income += t.amount;
    } else {
      months[monthKey].expense += t.amount;
      months[monthKey].categories[t.category] =
        (months[monthKey].categories[t.category] || 0) + t.amount;
    }
  });

  const sortedMonths = Object.keys(months).sort();

  // ── 1. Category spending comparison (current vs previous month) ──
  if (sortedMonths.length >= 2) {
    const currentMonth = sortedMonths[sortedMonths.length - 1];
    const prevMonth = sortedMonths[sortedMonths.length - 2];
    const currentCats = months[currentMonth].categories;
    const prevCats = months[prevMonth].categories;

    Object.keys(currentCats).forEach((cat) => {
      const curr = currentCats[cat] || 0;
      const prev = prevCats[cat] || 0;
      if (prev > 0) {
        const changePercent = ((curr - prev) / prev) * 100;
        if (Math.abs(changePercent) >= 10) {
          const direction = changePercent > 0 ? 'more' : 'less';
          insights.push({
            id: `cat-${cat}`,
            title: `${cat} Spending ${changePercent > 0 ? 'Up' : 'Down'}`,
            description: `You spent ${Math.abs(changePercent).toFixed(0)}% ${direction} on ${cat} this month compared to last month.`,
            type: changePercent > 0 ? 'warning' : 'success',
            value: changePercent,
          });
        }
      }
    });
  }

  // ── 2. Highest single expense ──
  const expenses = transactions.filter((t) => t.type === 'expense');
  if (expenses.length > 0) {
    const highest = expenses.reduce((max, t) => (t.amount > max.amount ? t : max), expenses[0]);
    insights.push({
      id: 'highest-expense',
      title: 'Highest Single Expense',
      description: `Your highest single expense was ₹${highest.amount.toLocaleString('en-IN')} on ${highest.category} at ${highest.merchant}.`,
      type: 'info',
      value: highest.amount,
    });
  }

  // ── 3. Best savings month ──
  const monthlySavings = sortedMonths.map((key) => ({
    month: key,
    savings: months[key].income - months[key].expense,
    label: format(parseISO(key + '-01'), 'MMMM'),
  }));

  if (monthlySavings.length > 0) {
    const bestMonth = monthlySavings.reduce((best, m) =>
      m.savings > best.savings ? m : best, monthlySavings[0]);
    insights.push({
      id: 'best-savings',
      title: 'Best Savings Month',
      description: `You saved ₹${bestMonth.savings.toLocaleString('en-IN')} in ${bestMonth.label} — your best month so far!`,
      type: 'success',
      value: bestMonth.savings,
    });
  }

  // ── 4. Average daily spending ──
  if (expenses.length > 0) {
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
    const daySpan = Math.max(1,
      Math.ceil(
        (new Date(expenses[expenses.length - 1].date) - new Date(expenses[0].date)) /
        (1000 * 60 * 60 * 24)
      )
    );
    const dailyAvg = Math.round(totalExpenses / daySpan);
    insights.push({
      id: 'daily-avg',
      title: 'Average Daily Spend',
      description: `You spend an average of ₹${dailyAvg.toLocaleString('en-IN')} per day across all categories.`,
      type: 'info',
      value: dailyAvg,
    });
  }

  // ── 5. Income trend ──
  if (sortedMonths.length >= 2) {
    const currentMonth = sortedMonths[sortedMonths.length - 1];
    const prevMonth = sortedMonths[sortedMonths.length - 2];
    const incomeChange = ((months[currentMonth].income - months[prevMonth].income) / months[prevMonth].income) * 100;
    if (Math.abs(incomeChange) > 0) {
      insights.push({
        id: 'income-trend',
        title: `Income ${incomeChange >= 0 ? 'Growth' : 'Decline'}`,
        description: `Your income ${incomeChange >= 0 ? 'increased' : 'decreased'} by ${Math.abs(incomeChange).toFixed(1)}% compared to last month.`,
        type: incomeChange >= 0 ? 'success' : 'warning',
        value: incomeChange,
      });
    }
  }

  return insights;
}

/**
 * Get top N spending categories with their totals and percentages.
 */
export function getTopCategories(transactions, count = 3) {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  const categoryTotals = {};
  expenses.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  return Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, count)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpense > 0 ? (amount / totalExpense) * 100 : 0,
    }));
}

/**
 * Get monthly income vs expense breakdown.
 */
export function getMonthlyBreakdown(transactions, selectedCategory = null) {
  const months = {};

  transactions.forEach((t) => {
    // If a category is selected and this transaction doesn't match, skip it
    if (selectedCategory && t.category !== selectedCategory && t.type === 'expense') {
      return;
    }
    // If a category is selected, we generally don't want to show 'income' unless we are specifically interested in category vs income, but let's assume if a category is selected, we only sum expenses for that category and maybe keep income 0 or keep it for comparison. Usually it's better to just show the expense trend for that category.
    // Let's only tally the selected category expenses.
    
    // We'll still initialize the month so the timeline remains consistent
    const monthKey = format(parseISO(t.date), 'MMM');
    const sortKey = format(parseISO(t.date), 'yyyy-MM');
    if (!months[sortKey]) {
      months[sortKey] = { month: monthKey, income: 0, expense: 0 };
    }
    
    // If we are filtering by category, only tally that category's expenses
    if (selectedCategory) {
      if (t.type === 'expense' && t.category === selectedCategory) {
        months[sortKey].expense += t.amount;
      }
    } else {
      // Normal behavior
      if (t.type === 'income') {
        months[sortKey].income += t.amount;
      } else {
        months[sortKey].expense += t.amount;
      }
    }
  });

  return Object.keys(months)
    .sort()
    .map((key) => months[key]);
}
