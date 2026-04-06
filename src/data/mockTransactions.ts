export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: "income" | "expense";
  amount: number;
}

export const initialTransactions: Transaction[] = [
  { id: "1", date: "2026-04-02", description: "April Salary", category: "Salary", type: "income", amount: 125000 },
  { id: "2", date: "2026-04-01", description: "Zomato Dinner", category: "Food", type: "expense", amount: 890 },
  { id: "3", date: "2026-03-31", description: "Freelance Project", category: "Freelance", type: "income", amount: 45000 },
  { id: "4", date: "2026-03-30", description: "Uber Rides", category: "Transport", type: "expense", amount: 1250 },
  { id: "5", date: "2026-03-28", description: "Rent Payment", category: "Rent", type: "expense", amount: 28000 },
  { id: "6", date: "2026-03-27", description: "Amazon Shopping", category: "Shopping", type: "expense", amount: 3450 },
  { id: "7", date: "2026-03-25", description: "Client Bonus", category: "Salary", type: "income", amount: 15000 },
  { id: "8", date: "2026-03-24", description: "Electricity Bill", category: "Utilities", type: "expense", amount: 1850 },
  { id: "9", date: "2026-03-22", description: "Movie Night", category: "Entertainment", type: "expense", amount: 650 },
  { id: "10", date: "2026-03-20", description: "Medical Checkup", category: "Health", type: "expense", amount: 3200 },
  { id: "11", date: "2026-03-18", description: "Stock Dividend", category: "Freelance", type: "income", amount: 8500 },
  { id: "12", date: "2026-03-15", description: "Swiggy Order", category: "Food", type: "expense", amount: 520 },
  { id: "13", date: "2026-03-10", description: "Internet Bill", category: "Utilities", type: "expense", amount: 999 },
  { id: "14", date: "2026-03-05", description: "New Headphones", category: "Shopping", type: "expense", amount: 4299 },
];

export const expenseCategories = ["Food", "Transport", "Rent", "Shopping", "Entertainment", "Utilities", "Health", "Bills"];