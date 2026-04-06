import { Card } from "../ui/Card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

export const BalanceTrendChart = () => {
  // Static monthly balance trend (demo data)
  const chartData = [
    { month: "Jan", balance: 45000 },
    { month: "Feb", balance: 62000 },
    { month: "Mar", balance: 89000 },
    { month: "Apr", balance: 105000 },
  ];

  return (
    <Card title="Balance Trend">
      <div className="h-80 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#e2e8f0" 
              className="dark:stroke-slate-700" 
            />
            <XAxis 
              dataKey="month" 
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickLine={false}
            />
            
            {/* Fixed Tooltip with proper formatter typing */}
            <Tooltip 
              formatter={(value, name) => {
                // Safe handling for any possible value type from Recharts
                const numValue = typeof value === "number" ? value : 0;
                return [
                  `₹${numValue.toLocaleString("en-IN")}`,
                  name as string
                ];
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

            <Line 
              type="natural" 
              dataKey="balance" 
              stroke="#10b981" 
              strokeWidth={4} 
              dot={{ 
                fill: "#10b981", 
                r: 6, 
                stroke: "#fff", 
                strokeWidth: 3 
              }}
              activeDot={{ 
                r: 8, 
                fill: "#10b981", 
                stroke: "#fff", 
                strokeWidth: 3 
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};