import React from "react";
import AnalyticsAreaChart from "./charts/AnalyticsAreaChart";
import CategoryPieChart from "./charts/CategoryPieChart";
import { TrendingUp, TrendingDown, PiggyBank, Activity } from "lucide-react";

const metrics = [
  {
    label: "Avg Monthly Income",
    value: "$15,108",
    change: "+4.2%",
    positive: true,
    icon: TrendingUp,
  },
  {
    label: "Avg Monthly Spend",
    value: "$9,277",
    change: "-2.1%",
    positive: true,
    icon: TrendingDown,
  },
  {
    label: "Savings Rate",
    value: "38.6%",
    change: "+1.4%",
    positive: true,
    icon: PiggyBank,
  },
  {
    label: "Net Worth Growth",
    value: "+$6,480",
    change: "+7.8% YTD",
    positive: true,
    icon: Activity,
  },
];

const AnalyticsDashboard = () => {
  return (
    <div className="flex flex-col gap-4 w-full h-[70vh]">
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4 h-[15vh]">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="p-4 bg-card rounded-lg border border-border shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground font-medium">
                  {m.label}
                </p>
                <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-primary flex-shrink-0">
                  <Icon size={14} />
                </div>
              </div>
              <div>
                <p className="text-xl font-bold">{m.value}</p>
                <p
                  className={`text-xs font-semibold mt-0.5 ${
                    m.positive ? "text-primary" : "text-destructive"
                  }`}
                >
                  {m.change} vs last year
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
        <div className="col-span-2 p-4 bg-card rounded-lg border border-border shadow-sm flex flex-col min-h-0">
          <p className="font-bold text-sm mb-2">
            Income vs Expenses (12 months)
          </p>
          <div className="flex-1 min-h-0">
            <AnalyticsAreaChart />
          </div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border shadow-sm flex flex-col min-h-0">
          <p className="font-bold text-sm mb-2">Spending by Category</p>
          <div className="flex-1 min-h-0">
            <CategoryPieChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
