
import React, { useState } from 'react'

export default function MyTask({task}) {

  const [search, setsearch] = useState('')

  const [status, setstatus] = useState('All status')

  const [priority, setpriority] = useState('All priority')

  const searchFilter = task.filter((elem, index) => {
    return elem.title.toLowerCase().includes(search.toLowerCase())
  })

  const statusFilter = searchFilter.filter((elem, index) => {
    if(status === "All status"){
      return true
    }

    return elem.status === status
  })

  const priorityFilter = statusFilter.filter((elem, index) => {
    if(priority === "All priority"){
      return true
    }

    return elem.priority === priority

  })

  console.log(statusFilter)

  console.log(searchFilter)

  const taskProgress = task.filter((elem, index) => {
    return elem.status === "In progress";
  });

  const taskCompleted = task.filter((elem, index) => {
    return elem.status === "Completed";
  });

  const taskPending = task.length - taskCompleted.length

  const completedPercentage = Math.round(
    (taskCompleted.length / task.length) * 100,
  );

  return (
    <div className="min-h-screen dark:bg-slate-800 bg-slate-50 p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800  dark:text-white">
            My Tasks
          </h1>
          <p className="text-slate-500 mt-2">
            Track and manage your personal tasks.
          </p>
        </div>

        <button className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl font-medium shadow-lg shadow-violet-200 transition">
          + Add New Task
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">My Total Tasks</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-3">{task.length}</h2>
          <p className="text-sm text-violet-600 mt-2">Assigned to me</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">Completed Tasks</p>
          <h2 className="text-3xl font-bold text-green-600 mt-3">{taskCompleted.length}</h2>
          <p className="text-sm text-green-600 mt-2">Successfully finished</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">Remaining Tasks</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-3">{taskPending}</h2>
          <p className="text-sm text-orange-500 mt-2">Still to complete</p>
        </div>

      </div>

      {/* Progress Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8">

        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              My Progress
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Your overall task completion
            </p>
          </div>

          <span className="text-xl font-bold text-violet-600">
            {completedPercentage}%
          </span>
        </div>

        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <div style={{ width: `${completedPercentage}%` }} className="h-full bg-violet-600 rounded-full"></div>
        </div>

        <p className="text-sm text-slate-500 mt-3">
          You have completed {taskCompleted.length} out of {task.length} tasks. Keep going!
        </p>

      </div>

      {/* Filter Section */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm mb-6">

        <div className="flex flex-col sm:flex-row gap-4">

          <input
            type="text"
            placeholder="Search my tasks..."
            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition"
            onChange={(e) => setsearch(e.target.value)}
          />

          <select onChange={(e) => setstatus(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 text-slate-600">
            <option value='All status'>All Status</option>
            <option value='Pending'>Pending</option>
            <option value='In progress'>In Progress</option>
            <option value='Completed'>Completed</option>
          </select>

          <select onClick={(e) => setpriority(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 text-slate-600">
            <option value='All priority'>All Priority</option>
            <option value='high'>High</option>
            <option value='medium'>Medium</option>
            <option value='low'>Low</option>
          </select>

        </div>
      </div>

      {/* My Task List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">
            My Task List
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Showing your assigned tasks
          </p>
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

              {/* Task 1 */}
              {priorityFilter.map((elem,index) => {
                return  <tr key={index} className="hover:bg-slate-50 transition">
                <td className="px-6 py-5">
                  <h3 className="font-semibold text-slate-800">
                    {elem.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {elem.description}
                  </p>
                </td>

                <td className="px-6 py-5 text-sm text-slate-600">
                  {elem.date}
                </td>

                <td className="px-6 py-5">
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
                    {elem.priority}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                    {elem.status}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <button className="text-violet-600 hover:text-violet-800 font-semibold text-sm">
                    View
                  </button>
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
