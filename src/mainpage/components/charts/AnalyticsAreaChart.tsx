import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  type TooltipProps,
} from "recharts";

const data = [
  { month: "Jan", income: 12400, expenses: 8200, savings: 4200 },
  { month: "Feb", income: 13100, expenses: 9100, savings: 4000 },
  { month: "Mar", income: 11800, expenses: 8400, savings: 3400 },
  { month: "Apr", income: 14200, expenses: 8900, savings: 5300 },
  { month: "May", income: 15600, expenses: 10200, savings: 5400 },
  { month: "Jun", income: 16281, expenses: 9800, savings: 6481 },
  { month: "Jul", income: 15100, expenses: 9200, savings: 5900 },
  { month: "Aug", income: 14800, expenses: 8600, savings: 6200 },
  { month: "Sep", income: 16100, expenses: 9800, savings: 6300 },
  { month: "Oct", income: 15900, expenses: 9400, savings: 6500 },
  { month: "Nov", income: 17200, expenses: 10100, savings: 7100 },
  { month: "Dec", income: 16281, expenses: 9643, savings: 6638 },
];

const CustomTooltip: React.FC<TooltipProps<number, string>> = ({
  active,
  payload,
  label,
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-md text-xs">
        <p className="font-semibold mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: ${(p.value as number).toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const AnalyticsAreaChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#27b481" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#27b481" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.4} />
        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
        <YAxis
          tick={{ fontSize: 11 }}
          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        <Area
          type="monotone"
          dataKey="income"
          stroke="#27b481"
          strokeWidth={2}
          fill="url(#incomeGrad)"
        />
        <Area
          type="monotone"
          dataKey="expenses"
          stroke="#ef4444"
          strokeWidth={2}
          fill="url(#expenseGrad)"
        />
        <Area
          type="monotone"
          dataKey="savings"
          stroke="#3b82f6"
          strokeWidth={2}
          fill="url(#savingsGrad)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AnalyticsAreaChart;
