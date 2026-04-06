import type { Transaction } from "../data/mockTransactions";

export const calculateTotal = (transactions: Transaction[], type: "income" | "expense"): number => {
  return transactions
    .filter((t) => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getBalance = (transactions: Transaction[]): number => {
  return calculateTotal(transactions, "income") - calculateTotal(transactions, "expense");
};

export const getHighestSpendingCategory = (transactions: Transaction[]) => {
  const expenseMap = new Map<string, number>();
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      expenseMap.set(t.category, (expenseMap.get(t.category) || 0) + t.amount);
    });

  let maxCategory = "";
  let maxAmount = 0;
  expenseMap.forEach((amount, category) => {
    if (amount > maxAmount) {
      maxAmount = amount;
      maxCategory = category;
    }
  });

  return { category: maxCategory, amount: maxAmount };
};