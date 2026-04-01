/**
 * Format a number as Indian Rupee currency.
 * Uses the Indian numbering system: ₹1,20,000
 */
export function formatCurrency(amount) {
  if (amount == null || isNaN(amount)) return '₹0';

  const isNegative = amount < 0;
  const absAmount = Math.abs(Math.round(amount));
  const str = absAmount.toString();

  // Indian number format: last 3 digits, then groups of 2
  let result = '';
  if (str.length <= 3) {
    result = str;
  } else {
    const last3 = str.slice(-3);
    const remaining = str.slice(0, -3);
    const pairs = [];
    for (let i = remaining.length; i > 0; i -= 2) {
      pairs.unshift(remaining.slice(Math.max(0, i - 2), i));
    }
    result = pairs.join(',') + ',' + last3;
  }

  return `${isNegative ? '-' : ''}₹${result}`;
}

/**
 * Format a number as a compact value (e.g., ₹1.2L, ₹85K)
 */
export function formatCompact(amount) {
  if (amount == null || isNaN(amount)) return '₹0';

  const absAmount = Math.abs(amount);
  if (absAmount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)}Cr`;
  }
  if (absAmount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (absAmount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return formatCurrency(amount);
}

/**
 * Format a percentage value with sign
 */
export function formatPercentage(value) {
  if (value == null || isNaN(value)) return '0%';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}
