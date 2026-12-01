import { BadgeIndianRupee, List } from "lucide-react";
import React from "react";

export default function TransactionTale() {
  return (
    <div className="bg-white rounded-2xl w-full mt-3">
      <div className="flex items-center gap-3 p-3">
        <div>
          <List size={28} color="#2a28b5" />
        </div>
        <div className="font-bold text-2xl">Transactions</div>
      </div>
      <hr />

      <div className="">

        <div className="flex items-center justify-between p-3">
          <div className="flex items-center  gap-5">
            <div>
              <BadgeIndianRupee size={30} color="#2a28b5" />
            </div>
            <div className="text-2xl font-bold">Salary</div>
          </div>

          <div className="font-bold text-2xl">+8000</div>
        </div>

        <hr />


         <div className="flex items-center justify-between p-3">
          <div className="flex items-center  gap-5">
            <div>
              <BadgeIndianRupee size={30} color="#2a28b5" />
            </div>
            <div className="text-2xl font-bold">Salary</div>
          </div>

          <div className="font-bold text-2xl">+8000</div>
        </div>

        <hr />



         <div className="flex items-center justify-between p-3">
          <div className="flex items-center  gap-5">
            <div>
              <BadgeIndianRupee size={30} color="#2a28b5" />
            </div>
            <div className="text-2xl font-bold">Salary</div>
          </div>

          <div className="font-bold text-2xl">+8000</div>
        </div>

        


      </div>

    </div>
  );
}
