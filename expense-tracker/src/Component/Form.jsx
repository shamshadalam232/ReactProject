import { Plus } from "lucide-react";
import React, { useEffect, useState } from "react";

export default function Form({ settransaction, edit, setedit }) {
  
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "",
  });

  

  console.log(formData);

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (edit === null) {
      settransaction((prev) => {
        return [...prev, formData];
      });

      setFormData({
        title: "",
        amount: "",
        type: "",
      });
    } else {
      settransaction((prev) => {
        return prev.map((item, index) => {
          if (index === edit.index) {
            return formData;
          } else {
            return item;
          }
        });
      });

      setFormData({
        title: "",
        amount: "",
        type: "",
      });

      setedit(null);
    }
  };

  useEffect(() => {
    if (edit === null) {
      setFormData({
        title: "",
        amount: "",
        type: "",
      });
    } else {
      setFormData({
        title: edit.item.title,
        amount: edit.item.amount,
        type: edit.item.type,
      });
    }
  }, [edit]);

  return (
    <div className="bg-white rounded-2xl pb-3">
      <div className="flex items-center justify-center gap-2 p-3">
        <div className="bg-violet-500 rounded-2xl">
          <Plus size={28} />
        </div>
        <div className="text-3xl font-bold">Add Transaction</div>
      </div>

      <form onSubmit={onSubmit}>
        <div>
          <p className="ml-5 text-2xl font-bold mb-2">Title</p>
          <input
            type="text"
            placeholder="Enter title..."
            className="ml-5 w-110 p-3 border-2 border-gray-300 rounded-2xl"
            name="title"
            onChange={onChange}
            required
            value={formData.title}
          />
        </div>
        <div>
          <p className="ml-5 text-2xl font-bold mb-2">Amount</p>
          <input
            type="number"
            placeholder="Enter amount..."
            className="ml-5 w-110 p-3 border-2 border-gray-300 rounded-2xl"
            min="1"
            name="amount"
            onChange={onChange}
            value={formData.amount}
            required
          />
        </div>

        <div className="ml-5 mt-3 flex justify-evenly">
          <div className="bg-green-200 p-4 rounded-2xl">
            <input
              type="radio"
              className=""
              name="type"
              value="Income"
              onChange={onChange}
              checked={formData.type === "Income"}
              required
            />
            <span className="text-2xl font-bold">Income</span>
          </div>
          <div className="bg-green-200 p-4 rounded-2xl">
            <input
              type="radio"
              name="type"
              value="Expense"
              onChange={onChange}
              required
              checked={formData.type === "Expense"}
            />
            <span className="text-2xl font-bold">Expense</span>
          </div>
        </div>

        <div className="flex bg-violet-800 justify-center items-center mt-3 p-2 m-10 rounded-2xl">
          <div className="bg-violet-500 rounded-2xl">
            <Plus size={28} />
          </div>
          <div className="text-3xl font-bold">
            <button type="submit">
              {edit === null ? "Add Transaction" : "Update Transaction"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
