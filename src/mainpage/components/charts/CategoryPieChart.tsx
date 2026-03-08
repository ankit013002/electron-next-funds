import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  type TooltipProps,
} from "recharts";

const data = [
  { name: "Food & Health", value: 1200 },
  { name: "Shopping", value: 700 },
  { name: "Entertainment", value: 500 },
  { name: "Bills & Utilities", value: 500 },
  { name: "Travel", value: 350 },
  { name: "Savings", value: 150 },
];

const COLORS = [
  "#27b481",
  "#f59e0b",
  "#3b82f6",
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
];

const CustomTooltip: React.FC<TooltipProps<number, string>> = ({
  active,
  payload,
}) => {
  if (active && payload && payload.length) {
    const total = data.reduce((s, d) => s + d.value, 0);
    const pct = (((payload[0].value as number) / total) * 100).toFixed(1);
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-md text-xs">
        <p className="font-semibold">{payload[0].name}</p>
        <p>${(payload[0].value as number).toLocaleString()}</p>
        <p className="text-muted-foreground">{pct}% of spending</p>
      </div>
    );
  }
  return null;
};

const CategoryPieChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          innerRadius="38%"
          outerRadius="65%"
          dataKey="value"
          paddingAngle={3}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CategoryPieChart;
