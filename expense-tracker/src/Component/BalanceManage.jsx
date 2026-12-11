import React from "react";
import purse from "../assets/purse_transparent.png";
import { TrendingDown, TrendingUp } from "lucide-react";

export default function BalanceManage({ transaction }) {
  const expence = transaction
    .filter((item) => {
      return item.type === "Expense";
    })
    .reduce((previous, current) => {
      return previous + Number(current.amount);
    }, 0);

  const income = transaction
    .filter((item) => {
      return item.type === "Income";
    })
    .reduce((previous, current) => {
      return previous + Number(current.amount);
    }, 0);

  const balance = income - expence;

  console.log(expence);
  return (
    <div className="text-white">
      <div className="flex items-center bg-violet-500 rounded-2xl p-3 justify-between w-full">
        <div>
          <div className="text-3xl">Total Balance</div>
          <div className="text-2xl">₹{balance}</div>
        </div>
        <div>
          <img src={purse} alt="" className="h-20 w-40" />
        </div>
      </div>

      <div className="flex w-full mt-3 gap-5 items-center">
        <div className="flex flex-1 bg-green-300 p-3 rounded-2xl items-center justify-between">
          <div className="bg-green-400 rounded-full p-2">
            <TrendingUp size={48} color="#2a28b5" />
          </div>
          <div className="mr-5">
            <div className="text-3xl">Income</div>
            <div className="text-2xl">₹{income}</div>
          </div>
        </div>

        <div className="flex flex-1 bg-red-200  p-3  rounded-2xl justify-between items-center">
          <div className="bg-red-400 rounded-full p-2">
            <TrendingDown size={48} color="#2a28b5" />
          </div>
          <div className="mr-5">
            <div className="text-3xl">Expense</div>
            <div className="text-2xl">₹{expence}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
