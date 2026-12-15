
import React, { useState } from 'react'

export default function AllTasks({task, setedit, edit, setisOpen}) {

  const [search, setsearch] = useState('')

  const [status, setstatus] = useState('All status')

  const [priority, setpriority] = useState('All priority')

  const [sort, setsort] = useState('')

  console.log(search)

  const filterSearch = task.filter((elem, index) => {
    return elem.title.toLowerCase().includes(search.toLowerCase())
  })

  const filterStatus = filterSearch.filter((elem) => {
     if(status === 'All status'){
      return true
     }

     return elem.status === status
  })

   const filterPriority = filterStatus.filter((elem) => {
     if(priority === 'All priority'){
      return true
     }

     return elem.priority === priority
  })

  const sortApply = [...filterPriority].sort((a,b) => {
    if(sort === "newest first"){
      return new Date(b.date) - new Date(a.date)
    }

    if(sort === "oldest first"){
      return new Date(a.date) - new Date(b.date)
    }
  }) 

  const taskPending = task.filter((elem, index) => {
    return elem.status === "Pending";
  });

  const taskProgress = task.filter((elem, index) => {
    return elem.status === "In progress";
  });

  const taskCompleted = task.filter((elem, index) => {
    return elem.status === "Completed";
  });

  const onChange = (e) => {
    setsearch(e.target.value)
  }

  return (
    <div className="min-h-screen dark:bg-slate-800 bg-slate-50 p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800  dark:text-white">
            All Tasks
          </h1>
          <p className="text-slate-500 mt-2">
            Manage and organize all your tasks in one place.
          </p>
        </div>

        <button className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl font-medium shadow-lg shadow-violet-200 transition">
          + Add New Task
        </button>
      </div>

      {/* Task Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">Total Tasks</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">{task.length}</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">Completed</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">{taskCompleted.length}</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">In Progress</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-2">{taskProgress.length}</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">Pending</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-2">{taskPending.length}</h2>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm mb-6">

        <div className="flex flex-col lg:flex-row gap-4">

          <input
            type="text"
            placeholder="Search tasks..."
            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition"
            onChange={onChange}
          />

          <select value={status} onChange={(e) => setstatus(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 text-slate-600">
            <option value='All status'>All Status</option>
            <option value='Pending'>Pending</option>
            <option value='In progress'>In Progress</option>
            <option value='Completed'>Completed</option>
          </select>

          <select value={priority} onChange={(e) => setpriority(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 text-slate-600">
            <option value="All priority">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select value={sort} onChange={(e) => setsort(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 text-slate-600">
            <option>Sort By</option>
            <option value="newest first">Newest First</option>
            <option value="oldest first">Oldest First</option>
          </select>

        </div>
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Task List
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Showing 4 of 24 tasks
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left min-w-[700px]">

            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="px-6 py-4 font-semibold">Task Name</th>
                <th className="px-6 py-4 font-semibold">Due Date</th>
                <th className="px-6 py-4 font-semibold">Priority</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {sortApply.map((elem, index) => { 
                   return <tr key={index} className="hover:bg-slate-50 transition">
                <td className="px-6 py-5">
                  <h3 className="font-semibold text-slate-800">{elem.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{elem.description}</p>
                </td>
                <td className="px-6 py-5 text-sm text-slate-600">{elem.date}</td>
                <td className="px-6 py-5">
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">{elem.priority}</span>
                </td>
                <td className="px-6 py-5">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">{elem.status}</span>
                </td>
                <td onClick={() => {setedit({
                  elem:elem,
                  index:index
                })
                setisOpen(true)}}  className="px-6 py-5">
                  <button className="text-violet-600 hover:text-violet-800 font-semibold text-sm">Edit</button>
                </td>
              </tr>
              })}
                


            </tbody>
          </table>

        </div>
      </div>

    </div>
  )
}
