import React from "react";

const categories = [
  { name: "Food & Health", spent: 1200, budget: 1500, color: "bg-chart-1" },
  { name: "Shopping", spent: 700, budget: 800, color: "bg-chart-4" },
  { name: "Entertainment", spent: 500, budget: 400, color: "bg-chart-5" },
  { name: "Bills & Utilities", spent: 500, budget: 600, color: "bg-primary" },
  { name: "Travel", spent: 350, budget: 500, color: "bg-chart-2" },
  { name: "Savings", spent: 150, budget: 300, color: "bg-chart-3" },
];

const SpendingBreakdown = () => {
  const total = categories.reduce((sum, c) => sum + c.spent, 0);

  return (
    <div className="p-4 bg-card rounded-lg shadow-md border border-border h-full flex flex-col gap-3 overflow-hidden">
      <div className="flex items-baseline justify-between">
        <p className="font-bold text-sm">Spending Breakdown</p>
        <p className="text-xs text-muted-foreground">This month</p>
      </div>

      <div className="flex justify-between text-xs border-b border-border pb-2">
        <span className="text-muted-foreground">Total spent</span>
        <span className="font-semibold">${total.toLocaleString()}</span>
      </div>

      <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
        {categories.map((cat) => {
          const pct = Math.min((cat.spent / cat.budget) * 100, 100);
          const over = cat.spent > cat.budget;
          return (
            <div key={cat.name}>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-xs font-medium">{cat.name}</span>
                <div className="flex gap-1 items-baseline">
                  <span
                    className={`text-xs font-semibold ${
                      over ? "text-destructive" : ""
                    }`}
                  >
                    ${cat.spent.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    / ${cat.budget.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    over ? "bg-destructive" : cat.color
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SpendingBreakdown;
