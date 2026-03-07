import React from "react";

const bills = [
  {
    name: "Electricity",
    due: "Mar 12",
    amount: "$124.50",
    icon: "⚡",
    urgent: true,
  },
  {
    name: "Water & Gas",
    due: "Mar 18",
    amount: "$67.20",
    icon: "💧",
    urgent: false,
  },
  {
    name: "Internet",
    due: "Mar 22",
    amount: "$59.99",
    icon: "📶",
    urgent: false,
  },
];

const UpcomingBills = () => {
  return (
    <div className="p-4 bg-card rounded-lg shadow-md border border-border h-full flex flex-col justify-between overflow-y-auto">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Upcoming Bills
        </p>
        <span className="badge badge-sm bg-destructive/15 text-destructive border-none">
          3 due
        </span>
      </div>

      <div className="flex flex-col gap-2 flex-1 justify-center">
        {bills.map((bill) => (
          <div key={bill.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">{bill.icon}</span>
              <div>
                <p className="text-xs font-medium leading-none">{bill.name}</p>
                <p
                  className={`text-[10px] ${
                    bill.urgent ? "text-destructive" : "text-muted-foreground"
                  }`}
                >
                  Due {bill.due}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold">{bill.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingBills;
