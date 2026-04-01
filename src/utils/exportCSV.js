import { format } from 'date-fns';

/**
 * Export an array of transaction objects to a CSV file and trigger download.
 * @param {Array} transactions - Array of transaction objects
 * @param {string} filename - Name of the downloaded file
 */
export function exportToCSV(transactions, filename = 'transactions.csv') {
  if (!transactions || transactions.length === 0) return;

  const headers = ['Date', 'Merchant', 'Description', 'Category', 'Type', 'Amount (₹)'];

  const rows = transactions.map((t) => [
    format(new Date(t.date), 'dd MMM yyyy'),
    `"${t.merchant}"`,
    `"${t.description}"`,
    t.category,
    t.type,
    t.type === 'expense' ? `-${t.amount}` : t.amount,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
