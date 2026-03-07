import React from "react";
import StatisticsLineChart from "./charts/StatisticsLineChart";

const Statistics = () => {
  return (
    <div className="py-2 bg-card rounded-lg shadow-md border border-border h-full flex flex-col overflow-y-auto overflow-x-hidden">
      <div className="font-bold flex justify-center">Statistics</div>
      <div className="flex-1">
        <StatisticsLineChart />
      </div>
    </div>
  );
};

export default Statistics;
