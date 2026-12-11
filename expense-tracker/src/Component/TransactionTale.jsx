import { BadgeIndianRupee, List, Pencil, Trash2 } from "lucide-react";
import React from "react";

export default function TransactionTale({ transaction, setedit, settransaction }) {
  
  const handleDelete = (deleteindex) => {
    settransaction((prev) => {
      return prev.filter((item, index) => {
        return index !== deleteindex
      })
    })
  }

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
        {transaction.map((item, index) => {
          return (
            <div key={index} className="flex items-center justify-between p-3">
              <div className="flex items-center  gap-5">
                <div>
                  <BadgeIndianRupee size={30} color="#2a28b5" />
                </div>
                <div className="text-2xl font-bold">{item.title}</div>
              </div>
              <button onClick={() => handleDelete(index)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition duration-200 shadow-sm">
                <Trash2 />
              </button>
              <button onClick={() => {
                setedit({item, index})
              }} className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold transition duration-200 shadow-sm">
                <Pencil />
              </button>
              <div className="font-bold text-2xl">{item.amount}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
