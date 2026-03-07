import React from "react";
import UpcomingBills from "./UpcomingBills";
import BalanceCard from "./BalanceCard";
import IncomeCard from "./IncomeCard";
import ExpensesCard from "./ExpensesCard";
import Statistics from "./Statistics";
import SpendingBreakdown from "./SpendingBreakdown";

const OverviewDashboard = () => {
  return (
    <div className="grid grid-cols-3 grid-rows-[20vh_50vh] gap-4 w-full h-full overflow-hidden">
      {/* Row 1: stat cards (col 1-2) + advertisement (col 3) */}
      <div className="col-span-2 grid grid-cols-3 gap-4 overflow-hidden">
        <BalanceCard />
        <IncomeCard />
        <ExpensesCard />
      </div>
      <UpcomingBills />

      {/* Row 2: statistics (col 1-2) + spending breakdown (col 3) */}
      <div className="col-span-2">
        <Statistics />
      </div>
      <SpendingBreakdown />
    </div>
  );
};

export default OverviewDashboard;
