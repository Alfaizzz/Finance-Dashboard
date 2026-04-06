import { Card } from "../ui/Card";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useTransactions } from "../../contexts/TransactionContext";

const COLORS = [
  "#10b981",
  "#f43f5e",
  "#8b5cf6",
  "#eab308",
  "#06b6d4",
  "#ec4899",
];

export const SpendingBreakdownChart = () => {
  const { transactions } = useTransactions();

  // Calculate expense breakdown by category
  const expenseData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc: { name: string; value: number }[], curr) => {
      const existing = acc.find((item) => item.name === curr.category);
      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({
          name: curr.category,
          value: curr.amount,
        });
      }
      return acc;
    }, []);

  return (
    <Card title="Spending Breakdown">
      <div className="h-80 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={
                expenseData.length > 0
                  ? expenseData
                  : [{ name: "No Data", value: 100 }]
              }
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={130}
              dataKey="value"
              nameKey="name"
            >
              {(expenseData.length > 0
                ? expenseData
                : [{ name: "No Data", value: 100 }]
              ).map((_entry, index: number) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            {/* Fixed Tooltip - safe handling for undefined value */}
            <Tooltip
              formatter={(value: any) => {
                // Safest way: handle any possible value type from Recharts
                const numValue = typeof value === "number" ? value : 0;
                return [`₹${numValue.toLocaleString("en-IN")}`, "Amount"];
              }}
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "none",
                borderRadius: "12px",
                color: "#fff",
                padding: "12px 16px",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.3)",
              }}
              itemStyle={{ color: "#fff", fontWeight: 500 }}
            />

            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
