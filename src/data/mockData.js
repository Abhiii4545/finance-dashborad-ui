export const categories = [
  'Food',
  'Transport',
  'Entertainment',
  'Health',
  'Shopping',
  'Salary',
  'Freelance',
  'Utilities',
  'Rent',
  'Investments',
];

export const incomeCategories = ['Salary', 'Freelance', 'Investments'];
export const expenseCategories = ['Food', 'Transport', 'Entertainment', 'Health', 'Shopping', 'Utilities', 'Rent'];

const transactions = [
  // ── January 2025 ──────────────────────────────────
  { id: 1,  date: '2025-01-03', amount: 85000,  category: 'Salary',        type: 'income',  description: 'Monthly salary credit',         merchant: 'TechCorp India' },
  { id: 2,  date: '2025-01-04', amount: 15000,  category: 'Rent',          type: 'expense', description: 'Monthly apartment rent',         merchant: 'Skyline Apartments' },
  { id: 3,  date: '2025-01-05', amount: 1250,   category: 'Food',          type: 'expense', description: 'Weekly grocery shopping',         merchant: 'BigBasket' },
  { id: 4,  date: '2025-01-07', amount: 450,    category: 'Transport',     type: 'expense', description: 'Uber ride to office',             merchant: 'Uber India' },
  { id: 5,  date: '2025-01-10', amount: 2500,   category: 'Entertainment', type: 'expense', description: 'Movie and dinner outing',         merchant: 'PVR Cinemas' },
  { id: 6,  date: '2025-01-12', amount: 12000,  category: 'Freelance',     type: 'income',  description: 'Logo design project',             merchant: 'DesignHub' },
  { id: 7,  date: '2025-01-14', amount: 3200,   category: 'Utilities',     type: 'expense', description: 'Electricity bill payment',         merchant: 'Tata Power' },
  { id: 8,  date: '2025-01-17', amount: 8400,   category: 'Shopping',      type: 'expense', description: 'New sneakers purchase',            merchant: 'Nike India' },
  { id: 9,  date: '2025-01-20', amount: 1800,   category: 'Health',        type: 'expense', description: 'Gym membership renewal',           merchant: 'Cult.fit' },
  { id: 10, date: '2025-01-25', amount: 5000,   category: 'Investments',   type: 'income',  description: 'Mutual fund dividend',             merchant: 'Zerodha' },
  { id: 11, date: '2025-01-28', amount: 950,    category: 'Food',          type: 'expense', description: 'Restaurant dinner',                merchant: 'Barbeque Nation' },

  // ── February 2025 ─────────────────────────────────
  { id: 12, date: '2025-02-01', amount: 85000,  category: 'Salary',        type: 'income',  description: 'Monthly salary credit',           merchant: 'TechCorp India' },
  { id: 13, date: '2025-02-02', amount: 15000,  category: 'Rent',          type: 'expense', description: 'Monthly apartment rent',           merchant: 'Skyline Apartments' },
  { id: 14, date: '2025-02-04', amount: 2100,   category: 'Food',          type: 'expense', description: 'Swiggy orders this week',          merchant: 'Swiggy' },
  { id: 15, date: '2025-02-06', amount: 600,    category: 'Transport',     type: 'expense', description: 'Metro pass recharge',              merchant: 'Delhi Metro' },
  { id: 16, date: '2025-02-09', amount: 4500,   category: 'Shopping',      type: 'expense', description: 'Amazon electronics purchase',      merchant: 'Amazon India' },
  { id: 17, date: '2025-02-11', amount: 15000,  category: 'Freelance',     type: 'income',  description: 'Website development project',      merchant: 'FreelanceBoard' },
  { id: 18, date: '2025-02-14', amount: 3800,   category: 'Entertainment', type: 'expense', description: 'Valentine dinner and gifts',       merchant: 'Taj Hotels' },
  { id: 19, date: '2025-02-16', amount: 2800,   category: 'Utilities',     type: 'expense', description: 'Internet and phone bill',          merchant: 'Airtel' },
  { id: 20, date: '2025-02-19', amount: 1500,   category: 'Health',        type: 'expense', description: 'Doctor consultation',              merchant: 'Apollo Clinic' },
  { id: 21, date: '2025-02-22', amount: 10000,  category: 'Investments',   type: 'income',  description: 'Stock trading profit',             merchant: 'Groww' },
  { id: 22, date: '2025-02-26', amount: 1350,   category: 'Food',          type: 'expense', description: 'Zomato weekend orders',            merchant: 'Zomato' },

  // ── March 2025 ────────────────────────────────────
  { id: 23, date: '2025-03-01', amount: 90000,  category: 'Salary',        type: 'income',  description: 'Monthly salary with bonus',        merchant: 'TechCorp India' },
  { id: 24, date: '2025-03-02', amount: 15000,  category: 'Rent',          type: 'expense', description: 'Monthly apartment rent',            merchant: 'Skyline Apartments' },
  { id: 25, date: '2025-03-04', amount: 1600,   category: 'Food',          type: 'expense', description: 'Grocery and fruits',                merchant: 'DMart' },
  { id: 26, date: '2025-03-06', amount: 350,    category: 'Transport',     type: 'expense', description: 'Ola ride to airport',               merchant: 'Ola Cabs' },
  { id: 27, date: '2025-03-08', amount: 2200,   category: 'Entertainment', type: 'expense', description: 'Concert tickets',                   merchant: 'BookMyShow' },
  { id: 28, date: '2025-03-10', amount: 20000,  category: 'Freelance',     type: 'income',  description: 'Mobile app UI project',             merchant: 'Toptal' },
  { id: 29, date: '2025-03-12', amount: 6500,   category: 'Shopping',      type: 'expense', description: 'Myntra clothing haul',              merchant: 'Myntra' },
  { id: 30, date: '2025-03-15', amount: 3500,   category: 'Utilities',     type: 'expense', description: 'Electricity and water bill',        merchant: 'Tata Power' },
  { id: 31, date: '2025-03-18', amount: 2200,   category: 'Health',        type: 'expense', description: 'Annual health checkup',             merchant: 'Max Healthcare' },
  { id: 32, date: '2025-03-22', amount: 15000,  category: 'Investments',   type: 'income',  description: 'SIP returns credited',              merchant: 'Zerodha' },
  { id: 33, date: '2025-03-25', amount: 1100,   category: 'Food',          type: 'expense', description: 'Birthday party dinner',             merchant: 'The Leela Palace' },
  { id: 34, date: '2025-03-28', amount: 750,    category: 'Transport',     type: 'expense', description: 'Rapido bike rides this month',      merchant: 'Rapido' },

  // ── April 2025 ────────────────────────────────────
  { id: 35, date: '2025-04-01', amount: 85000,  category: 'Salary',        type: 'income',  description: 'Monthly salary credit',             merchant: 'TechCorp India' },
  { id: 36, date: '2025-04-02', amount: 15000,  category: 'Rent',          type: 'expense', description: 'Monthly apartment rent',             merchant: 'Skyline Apartments' },
  { id: 37, date: '2025-04-04', amount: 1800,   category: 'Food',          type: 'expense', description: 'Weekly grocery from BigBasket',      merchant: 'BigBasket' },
  { id: 38, date: '2025-04-06', amount: 500,    category: 'Transport',     type: 'expense', description: 'Uber to client meeting',             merchant: 'Uber India' },
  { id: 39, date: '2025-04-08', amount: 3000,   category: 'Entertainment', type: 'expense', description: 'Netflix and gaming subscriptions',   merchant: 'Netflix India' },
  { id: 40, date: '2025-04-10', amount: 18000,  category: 'Freelance',     type: 'income',  description: 'Dashboard design project',           merchant: 'Fiverr' },
  { id: 41, date: '2025-04-12', amount: 7200,   category: 'Shopping',      type: 'expense', description: 'New headphones and accessories',     merchant: 'Croma' },
  { id: 42, date: '2025-04-14', amount: 3100,   category: 'Utilities',     type: 'expense', description: 'Internet and electricity bill',      merchant: 'Jio Fiber' },
  { id: 43, date: '2025-04-16', amount: 4500,   category: 'Health',        type: 'expense', description: 'Dental treatment',                   merchant: 'Clove Dental' },
  { id: 44, date: '2025-04-18', amount: 8000,   category: 'Investments',   type: 'income',  description: 'Crypto staking rewards',             merchant: 'CoinDCX' },
  { id: 45, date: '2025-04-20', amount: 2400,   category: 'Food',          type: 'expense', description: 'Weekend brunch with friends',        merchant: 'Cafe Delhi Heights' },
];

export default transactions;
