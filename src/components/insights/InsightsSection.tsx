import { Card } from "../ui/Card";
import { useTransactions } from "../../contexts/TransactionContext";
import { getHighestSpendingCategory } from "../../utils/calculations";

export const InsightsSection = () => {
  const { transactions } = useTransactions();
  const highest = getHighestSpendingCategory(transactions);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card title="Key Insight">
        <div className="text-center py-8">
          <p className="text-5xl font-bold text-rose-600">₹{highest.amount.toLocaleString("en-IN")}</p>
          <p className="mt-3 text-lg">spent on <span className="font-semibold">{highest.category || "—"}</span></p>
          <p className="text-sm text-slate-500 mt-6">Highest spending category this period</p>
        </div>
      </Card>

      <Card title="Monthly Comparison">
        <div className="space-y-6 pt-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 dark:text-slate-400">Income this month</span>
            <span className="font-medium text-emerald-600">+12.5%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600 dark:text-slate-400">Expenses this month</span>
            <span className="font-medium text-rose-600">-3.2%</span>
          </div>
          <p className="text-sm text-emerald-600 font-medium">You're saving more compared to last month ✅</p>
        </div>
      </Card>
    </div>
  );
};