import React, { useState } from "react";
import { Search, ArrowDownLeft, ArrowUpRight, Filter } from "lucide-react";

const transactions = [
  {
    id: 1,
    name: "Salary Deposit",
    category: "Income",
    date: "Mar 5, 2026",
    amount: 16281.48,
    icon: "💰",
  },
  {
    id: 2,
    name: "Whole Foods Market",
    category: "Food & Health",
    date: "Mar 5, 2026",
    amount: -86.4,
    icon: "🛒",
  },
  {
    id: 3,
    name: "Electric Bill",
    category: "Bills & Utilities",
    date: "Mar 4, 2026",
    amount: -124.5,
    icon: "⚡",
  },
  {
    id: 4,
    name: "Netflix",
    category: "Entertainment",
    date: "Mar 4, 2026",
    amount: -15.99,
    icon: "📺",
  },
  {
    id: 5,
    name: "Uber",
    category: "Travel",
    date: "Mar 3, 2026",
    amount: -24.5,
    icon: "🚗",
  },
  {
    id: 6,
    name: "Amazon",
    category: "Shopping",
    date: "Mar 3, 2026",
    amount: -134.99,
    icon: "📦",
  },
  {
    id: 7,
    name: "Starbucks",
    category: "Food & Health",
    date: "Mar 2, 2026",
    amount: -7.45,
    icon: "☕",
  },
  {
    id: 8,
    name: "Gym Membership",
    category: "Health",
    date: "Mar 1, 2026",
    amount: -49.99,
    icon: "🏋️",
  },
  {
    id: 9,
    name: "Freelance Payment",
    category: "Income",
    date: "Feb 28, 2026",
    amount: 850.0,
    icon: "💼",
  },
  {
    id: 10,
    name: "Spotify",
    category: "Entertainment",
    date: "Feb 28, 2026",
    amount: -9.99,
    icon: "🎵",
  },
  {
    id: 11,
    name: "Water & Gas Bill",
    category: "Bills & Utilities",
    date: "Feb 27, 2026",
    amount: -67.2,
    icon: "💧",
  },
  {
    id: 12,
    name: "Zara",
    category: "Shopping",
    date: "Feb 26, 2026",
    amount: -89.0,
    icon: "👕",
  },
  {
    id: 13,
    name: "Doctor Visit Copay",
    category: "Health",
    date: "Feb 25, 2026",
    amount: -25.0,
    icon: "🏥",
  },
  {
    id: 14,
    name: "Restaurant - Olive Garden",
    category: "Food & Health",
    date: "Feb 24, 2026",
    amount: -62.8,
    icon: "🍽️",
  },
  {
    id: 15,
    name: "Interest Income",
    category: "Income",
    date: "Feb 22, 2026",
    amount: 149.0,
    icon: "🏦",
  },
];

const categories = [
  "All",
  "Income",
  "Food & Health",
  "Entertainment",
  "Travel",
  "Shopping",
  "Bills & Utilities",
  "Health",
];

const fmt = (n: number) =>
  Math.abs(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const TransactionsDashboard = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = transactions.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || t.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const totalIn = filtered
    .filter((t) => t.amount > 0)
    .reduce((s, t) => s + t.amount, 0);
  const totalOut = filtered
    .filter((t) => t.amount < 0)
    .reduce((s, t) => s + t.amount, 0);
  const net = totalIn + totalOut;

  return (
    <div className="flex flex-col gap-4 w-full h-[70vh]">
      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-4 h-[12vh]">
        <div className="p-4 bg-card rounded-lg border border-border shadow-sm flex flex-col justify-between">
          <p className="text-xs text-muted-foreground font-medium">Money In</p>
          <p className="text-xl font-bold text-primary">+${fmt(totalIn)}</p>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border shadow-sm flex flex-col justify-between">
          <p className="text-xs text-muted-foreground font-medium">Money Out</p>
          <p className="text-xl font-bold text-destructive">
            -${fmt(totalOut)}
          </p>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border shadow-sm flex flex-col justify-between">
          <p className="text-xs text-muted-foreground font-medium">Net</p>
          <p
            className={`text-xl font-bold ${
              net >= 0 ? "text-primary" : "text-destructive"
            }`}
          >
            {net >= 0 ? "+" : "-"}${fmt(net)}
          </p>
        </div>
      </div>

      {/* Transaction panel */}
      <div className="bg-card rounded-lg border border-border shadow-sm flex flex-col flex-1 min-h-0">
        {/* Search + category filters */}
        <div className="p-3 border-b border-border flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-1.5 flex-1">
              <Search
                size={13}
                className="text-muted-foreground flex-shrink-0"
              />
              <input
                type="text"
                placeholder="Search transactions..."
                className="grow bg-transparent text-sm outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Filter size={13} />
              <span>{filtered.length} results</span>
            </div>
          </div>
          <div className="flex gap-1 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`btn btn-xs rounded-full ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted border-muted text-muted-foreground hover:bg-secondary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-[1fr_auto_auto] px-4 py-2 border-b border-border text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">
          <span>Transaction</span>
          <span className="text-right pr-8">Category</span>
          <span className="text-right">Amount</span>
        </div>

        {/* Rows */}
        <div className="overflow-y-auto flex-1">
          {filtered.length === 0 ? (
            <div className="flex items-center justify-center h-24 text-sm text-muted-foreground">
              No transactions found
            </div>
          ) : (
            filtered.map((t) => (
              <div
                key={t.id}
                className="grid grid-cols-[1fr_auto_auto] items-center px-4 py-2.5 border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm flex-shrink-0">
                    {t.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-none">{t.name}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {t.date}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-muted-foreground pr-8">
                  {t.category}
                </span>
                <div className="flex items-center gap-1 justify-end">
                  {t.amount > 0 ? (
                    <ArrowDownLeft size={12} className="text-primary" />
                  ) : (
                    <ArrowUpRight size={12} className="text-destructive" />
                  )}
                  <span
                    className={`text-sm font-semibold ${
                      t.amount > 0 ? "text-primary" : "text-destructive"
                    }`}
                  >
                    {t.amount > 0 ? "+" : "-"}${fmt(t.amount)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionsDashboard;
