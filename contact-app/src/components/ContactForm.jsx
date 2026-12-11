import React, { useEffect } from "react";
import { useState } from "react";

export default function ContactForm({ setcontact, setedit , edit }) {

  const [form, setform] = useState({
    name: "",
    phoneNo: "",
    email: "",
    address: "",
  });

  const [error, seterror] = useState("");

  console.log(form);

  const onChange = (e) => {
    const { name, value } = e.target;
    setform((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if(edit === null){
    if (
      form.name === "" ||
      form.phoneNo === "" ||
      form.email === "" ||
      form.address === ""
    ) {
      seterror("Something is wrong please check form.")
      return ;
    } else {
      seterror('')
      setcontact((prev) => {
        return [...prev, form];
      });

      setform({
        name: "",
        phoneNo: "",
        email: "",
        address: "",
      });
    }
  } else {
    setcontact((prev) => {
      return prev.map((item, i) => {
        if(i === edit.index) {
          return form
        } else {
          return item
        }
      })      
    })

     setform({
        name: "",
        phoneNo: "",
        email: "",
        address: "",
      });

    // setedit(null)
  }
  };

  useEffect(() => {
     if(edit === null){
      setform({
        name:'',
        phoneNo:'',
        email:'',
        address:''
      })

     } else {
      setform({
        name:edit.elem.name,
        phoneNo:edit.elem.phoneNo,
        email:edit.elem.email,
        address:edit.elem.address
      })
     }
  },[edit])
  

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg w-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        ➕ Add New Contact
      </h2>

      <form onSubmit={onSubmit}>
        <div className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Enter contact name..."
            className="w-full border-2 border-gray-200 rounded-xl px-5 py-5 text-lg outline-none focus:border-blue-500 transition"
            name="name"
            value={form.name}
            onChange={onChange}
          />

          {error && (
            <p className="text-red-500">{error}</p>
          )}

          <input
            type="text"
            placeholder="Enter phone No..."
            className="w-full border-2 border-gray-200 rounded-xl px-5 py-5 text-lg outline-none focus:border-blue-500 transition"
            name="phoneNo"
            value={form.phoneNo}
            onChange={onChange}
          />

          <input
            type="text"
            placeholder="Enter email id..."
            className="w-full border-2 border-gray-200 rounded-xl px-5 py-5 text-lg outline-none focus:border-blue-500 transition"
            name="email"
            value={form.email}
            onChange={onChange}
          />

          <input
            type="text"
            placeholder="Enter address..."
            className="w-full border-2 border-gray-200 rounded-xl px-5 py-5 text-lg outline-none focus:border-blue-500 transition"
            name="address"
            value={form.address}
            onChange={onChange}
          />

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-5 rounded-xl transition">
            + Add Contact
          </button>
        </div>
      </form>
    </div>
  );
}
