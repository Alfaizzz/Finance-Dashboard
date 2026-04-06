import { Card } from "../ui/Card";
import { useTransactions } from "../../contexts/TransactionContext";
import { calculateTotal, getBalance } from "../../utils/calculations";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

export const SummaryCards = () => {
  const { transactions } = useTransactions();

  const totalIncome = calculateTotal(transactions, "income");
  const totalExpense = calculateTotal(transactions, "expense");
  const balance = getBalance(transactions);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Total Balance</p>
            <p className="text-4xl font-semibold mt-2 text-slate-900 dark:text-white">
              {new Intl.NumberFormat("en-IN").format(balance)}
            </p>
          </div>
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center">
            <Wallet className="text-emerald-600" size={28} />
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Total Income</p>
            <p className="text-4xl font-semibold mt-2 text-emerald-600">
              ₹{totalIncome.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center">
            <TrendingUp className="text-emerald-600" size={28} />
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Total Expenses</p>
            <p className="text-4xl font-semibold mt-2 text-rose-600">
              ₹{totalExpense.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center">
            <TrendingDown className="text-rose-600" size={28} />
          </div>
        </div>
      </Card>
    </div>
  );
};