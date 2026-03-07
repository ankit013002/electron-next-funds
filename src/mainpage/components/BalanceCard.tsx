import React from "react";
import { PiMoneyWavyFill } from "react-icons/pi";

const BalanceCard = () => {
  return (
    <div className="p-4 bg-card rounded-lg shadow-md border border-border h-full max-h-[20vh] overflow-y-auto flex flex-col justify-between gap-2">
      <div>
        <p className="text-xs text-muted-foreground font-medium mb-1">
          My balance
        </p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-bold">$83,172.64</h3>
          <span className="text-primary text-xs font-semibold">+6.7%</span>
        </div>
      </div>

      <div className="flex gap-2 items-center">
        <span className="font-mono text-xs tracking-wider text-muted-foreground">
          6549 7329 9821 2472
        </span>
        <button className="btn btn-ghost btn-xs text-primary hover:bg-secondary border-primary">
          Copy
        </button>
      </div>

      <div className="flex gap-2">
        <button className="btn btn-sm flex-1 bg-primary text-primary-foreground border-primary hover:opacity-90 gap-1">
          Send
          <PiMoneyWavyFill className="text-base" />
        </button>
        <button className="btn btn-sm flex-1 bg-secondary border-secondary text-primary hover:opacity-90 gap-1">
          Request
          <PiMoneyWavyFill className="text-base" />
        </button>
      </div>
    </div>
  );
};

export default BalanceCard;
