import { FaCreditCard } from "react-icons/fa";

const ExpensesCard = () => {
  return (
    <div className="p-4 bg-card rounded-lg shadow-md border border-border h-full flex flex-col justify-between max-h-[20vh] overflow-y-auto">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-destructive/15 text-destructive flex-shrink-0">
          <FaCreditCard size={14} />
        </div>
        <p className="text-xs text-muted-foreground font-medium">
          Monthly expenses
        </p>
      </div>

      <div>
        <h3 className="text-2xl font-bold">
          $6,638
          <span className="text-xs font-normal text-muted-foreground">.72</span>
        </h3>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-xs text-destructive font-semibold">-8.6%</span>
        <span className="text-xs text-muted-foreground">vs last month</span>
      </div>
    </div>
  );
};

export default ExpensesCard;
