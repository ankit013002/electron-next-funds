import React, { useState } from "react";
import CreditCardCarousel from "./CreditCardCarousel";
import { FaPlus, FaArrowUp, FaArrowDown, FaExchangeAlt } from "react-icons/fa";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

const recentTransactions = [
  {
    id: 1,
    name: "Salary Deposit",
    category: "Income",
    date: "Mar 5",
    amount: 16281.48,
    icon: "💰",
  },
  {
    id: 2,
    name: "Whole Foods",
    category: "Food & Health",
    date: "Mar 5",
    amount: -86.4,
    icon: "🛒",
  },
  {
    id: 3,
    name: "Electric Bill",
    category: "Utilities",
    date: "Mar 4",
    amount: -124.5,
    icon: "⚡",
  },
  {
    id: 4,
    name: "Netflix",
    category: "Entertainment",
    date: "Mar 4",
    amount: -15.99,
    icon: "📺",
  },
  {
    id: 5,
    name: "Amazon",
    category: "Shopping",
    date: "Mar 3",
    amount: -134.99,
    icon: "📦",
  },
];

const accounts = [
  {
    name: "Checking Account",
    number: "****2472",
    balance: "$83,172.64",
    primary: true,
  },
  {
    name: "Savings Account",
    number: "****8814",
    balance: "$24,500.00",
    primary: false,
  },
  {
    name: "Investment Account",
    number: "****3391",
    balance: "$142,380.00",
    primary: false,
  },
];

const fmt = (n: number) =>
  Math.abs(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const WalletDashboard = () => {
  const [selectedAccount, setSelectedAccount] = useState(0);

  return (
    <div className="flex flex-col gap-4 w-full h-[70vh]">
      {/* Top section */}
      <div className="grid grid-cols-[auto_1fr] gap-4 h-[42vh]">
        {/* Cards panel */}
        <div className="flex flex-col gap-4 p-4 bg-card rounded-lg shadow-md border border-border w-fit">
          <div className="flex items-center justify-between gap-8">
            <h2 className="font-bold text-base">Your Cards</h2>
            <button className="btn btn-xs btn-circle bg-primary text-primary-foreground border-none hover:opacity-80">
              <FaPlus size={10} />
            </button>
          </div>
          <CreditCardCarousel />
          {/* Quick actions */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Send", icon: FaArrowUp },
              { label: "Receive", icon: FaArrowDown },
              { label: "Transfer", icon: FaExchangeAlt },
            ].map(({ label, icon: Icon }) => (
              <button
                key={label}
                className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground text-primary transition-colors"
              >
                <Icon size={16} />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Accounts panel */}
        <div className="flex flex-col gap-3 p-4 bg-card rounded-lg shadow-md border border-border overflow-hidden">
          <h2 className="font-bold text-base">Accounts</h2>
          <div className="flex flex-col gap-2 flex-1">
            {accounts.map((acc, i) => (
              <button
                key={acc.name}
                onClick={() => setSelectedAccount(i)}
                className={`flex items-center justify-between p-3 rounded-lg border transition-colors text-left ${
                  selectedAccount === i
                    ? "border-primary bg-secondary"
                    : "border-border hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                      acc.primary
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {acc.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-none">
                      {acc.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {acc.number}
                    </p>
                  </div>
                </div>
                <p
                  className={`text-sm font-bold ${selectedAccount === i ? "text-primary" : ""}`}
                >
                  {acc.balance}
                </p>
              </button>
            ))}
          </div>

          {/* Selected account detail */}
          <div className="p-3 rounded-lg bg-secondary border border-border mt-auto">
            <p className="text-xs text-muted-foreground font-medium mb-1">
              Selected: {accounts[selectedAccount].name}
            </p>
            <p className="text-2xl font-bold text-primary">
              {accounts[selectedAccount].balance}
            </p>
            <div className="flex gap-2 mt-2">
              <button className="btn btn-sm flex-1 bg-primary text-primary-foreground border-primary hover:opacity-90">
                View Statement
              </button>
              <button className="btn btn-sm flex-1 bg-card border-border hover:bg-muted">
                Move Funds
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent transactions strip */}
      <div className="flex-1 min-h-0 bg-card rounded-lg border border-border shadow-sm flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <p className="font-bold text-sm">Recent Transactions</p>
          <span className="text-xs text-muted-foreground">
            Last 5 transactions
          </span>
        </div>
        <div className="overflow-y-auto flex-1">
          {recentTransactions.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between px-4 py-2.5 border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm flex-shrink-0">
                  {t.icon}
                </div>
                <div>
                  <p className="text-sm font-medium leading-none">{t.name}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {t.category} · {t.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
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
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletDashboard;
