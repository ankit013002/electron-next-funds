"use client";

import { useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import OverviewDashboard from "./components/OverviewDashboard";
import WalletDashboard from "./components/WalletDashboard";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import TransactionsDashboard from "./components/TransactionsDashboard";

export default function MainPage() {
  const [menuIndexSelect, setMenuIndexSelected] = useState(0);

  const handleTabClick = (i: number) => {
    console.log(i);
    setMenuIndexSelected(i);
    const target = document.getElementById(`item${i + 1}`);
    if (target) target.scrollIntoView({ behavior: "smooth", inline: "center" });
  };

  return (
    <div className="flex flex-col p-10 gap-y-15">
      <DashboardHeader
        menuIndexSelect={menuIndexSelect}
        handleTabClick={handleTabClick}
      />
      <div className="carousel">
        <div id="item1" className="carousel-item w-full">
          <OverviewDashboard />
        </div>
        <div id="item2" className="carousel-item w-full">
          <WalletDashboard />
        </div>
        <div id="item3" className="carousel-item w-full">
          <AnalyticsDashboard />
        </div>
        <div id="item4" className="carousel-item w-full">
          <TransactionsDashboard />
        </div>
      </div>
    </div>
  );
}
