// HomeLedger's November 2026 — one household, one month, every figure the
// site shows is computed from this file. The Miller household: two incomes,
// ten budget categories, three savings goals, the month's recent activity
// and the bills waiting in December.
const LEDGER = {
  household: "The Miller Household",
  month: "November 2026",
  daysInMonth: 30,
  today: 29, // the 29th: two days of the month left

  income: [
    { name: "Salary — Alex", amount: 3600 },
    { name: "Salary — Maria", amount: 1240 },
  ],

  // bucket: needs | wants — the 50/30/20 guide groups the categories.
  categories: [
    { name: "Housing (rent)", bucket: "needs", budget: 1450, spent: 1450 },
    { name: "Groceries", bucket: "needs", budget: 620, spent: 548 },
    { name: "Utilities", bucket: "needs", budget: 210, spent: 186 },
    { name: "Transport", bucket: "needs", budget: 240, spent: 203 },
    { name: "Kids & school", bucket: "needs", budget: 260, spent: 214 },
    { name: "Health", bucket: "needs", budget: 150, spent: 96 },
    { name: "Dining out", bucket: "wants", budget: 180, spent: 226 },
    { name: "Fun & streaming", bucket: "wants", budget: 90, spent: 74 },
    { name: "Clothing", bucket: "wants", budget: 120, spent: 58 },
    { name: "Home & repairs", bucket: "wants", budget: 130, spent: 41 },
  ],

  // The month's savings transfer, split across the goals below (400+250+300).
  savingsPlanned: 950,

  activity: [
    { date: "Nov 28", name: "FreshMart — weekly shop", category: "Groceries", amount: -86.40 },
    { date: "Nov 27", name: "Fuel — City Petrol", category: "Transport", amount: -42.00 },
    { date: "Nov 26", name: "Noodle House — family dinner", category: "Dining out", amount: -58.50 },
    { date: "Nov 25", name: "Electric bill", category: "Utilities", amount: -92.30 },
    { date: "Nov 24", name: "School supplies", category: "Kids & school", amount: -37.25 },
    { date: "Nov 23", name: "FreshMart — weekly shop", category: "Groceries", amount: -74.10 },
    { date: "Nov 21", name: "Pharmacy", category: "Health", amount: -24.60 },
    { date: "Nov 20", name: "Cinema tickets", category: "Fun & streaming", amount: -31.00 },
    { date: "Nov 18", name: "Kids' shoes", category: "Clothing", amount: -58.00 },
    { date: "Nov 15", name: "Rent", category: "Housing (rent)", amount: -1450.00 },
  ],

  bills: [
    { date: "Dec 1", name: "Rent", amount: 1450 },
    { date: "Dec 3", name: "Internet", amount: 59 },
    { date: "Dec 5", name: "Electric (estimate)", amount: 95 },
    { date: "Dec 9", name: "Car insurance", amount: 112 },
  ],

  goals: [
    { name: "Emergency fund", saved: 6300, target: 10000, monthly: 400, note: "Six months of essentials, held in a separate account." },
    { name: "Family trip — June 2027", saved: 1150, target: 2400, monthly: 250, note: "Train tickets and a week by the sea for four." },
    { name: "New laptop", saved: 620, target: 900, monthly: 300, note: "Maria's work laptop is on its last battery." },
  ],
};
