import React, { useEffect, useState } from "react";
import { X, CalendarDays, Plus, FaceExpressionlessIcon } from "lucide-react";

export default function AddTask({setisOpen, settask, edit, setedit}) {

    const [form, setform] = useState({
      title:"",
      description:"",
      date:"",
      priority:"",
      status:""
    })

    const [error, seterror] = useState({})

    console.log(error)

    console.log(form)

    const onChange = (e) => {

      const{name, value} = e.target 
        setform((prev) => ({
          ...prev,
          [name]:value
        })) 

        seterror((prev)  => {
          const updated = {...prev};
          delete updated[name]
          return updated
        })
    }

    const onSubmit = (e) => {
      e.preventDefault()

      const newError = {}

      if(form.title.trim()  === ""){
         newError.title = "Task title is required"
      } 
       if (form.description.trim().length < 10){
         newError.description = "Description must be at least 10 characters"
      } 

      if(form.date === ""){
        newError.date = "Due date is required"
      }
       if (form.priority === ""){
         newError.priority = "Please select a priority"
      } 
       if(form.status === ""){
         newError.status = "Please select a status"
      }

      seterror(newError)

      if (Object.keys(newError).length >  0){
         return ;
      } else {
        if(edit === null){
            settask((prev) => {
        return [...prev,
        form]
      })
        } else {
          settask((prev) => {
            return prev.map((elem, index) => {
              if(index === edit.index){
                return form
              }
              return elem
            })
          })
        }
      

      setform({
        title:"",
        description:"",
        date:"",
        priority:"",
        status:""
      })
      }
    }

    useEffect(() => {
      if(edit){
        setform(edit.elem)
      }
    },[edit])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-lg rounded-2xl bg-white p-7 shadow-2xl">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Add New Task
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Create a new task and manage your work.
            </p>
          </div>

          <button onClick={() => setisOpen(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <X size={22} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Task Title
            </label>
            <input
              onChange={onChange}
              type="text"
              placeholder="Enter task title..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              name="title"
              value={form.title}
            />
            {error.title && <p className="text-red-700">{error.title}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Description
            </label>
            <textarea
              rows="3"
              placeholder="Write task description..."
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              name="description"
              value={form.description}
              onChange={onChange}
            ></textarea>
            {error.description && <p className="text-red-600">{error.description}</p>}
          </div>

          {/* Date */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Due Date
            </label>
            <div className="relative">
              <input
                type="date"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                name="date"
                value={form.date}
                onChange={onChange}
              />
              {error.date && <p className="text-red-600">{error.date}</p>}
              {/* <CalendarDays
                size={18}
                className="absolute right-4 top-3 text-slate-400"
              /> */}
            </div>
          </div>

          {/* Priority and Status */}
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Priority
              </label>
              <select name="priority" value={form.priority} onChange={onChange} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500">
                <option value="All priority">Select Priority</option>
                <option value="high">High</option>
                <option value="medium" >Medium</option>
                <option value="low">Low</option>
              </select>
              {error.priority && <p className="text-red-600">{error.priority}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Status
              </label>
              <select name="status" onChange={onChange} value={form.status} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500">
                <option value="All status">Select Status</option>
                <option value="Pending">Pending</option>
                <option value="In progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              {error.status && <p className="text-red-600">{error.status}</p>}
            </div>

          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">

            <button
              onClick={() => setisOpen(FaceExpressionlessIcon)}
              type="button"
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
            >
              <Plus size={18} />
              Add Task
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}