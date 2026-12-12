
import React from 'react'

export default function Dashboard({setisOpen}) {
  return (
    <div className="min-h-screen bg-slate-50 p-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Dashboard
          </h1>
          <p className="text-slate-500 mt-2">
            Welcome back! Here's your task overview.
          </p>
        </div>

        <button onClick={() => setisOpen(true)} className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl font-medium shadow-lg shadow-violet-200 transition">
          + Add New Task
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm">Total Tasks</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-3">24</h2>
          <p className="text-sm text-violet-600 mt-2">All your tasks</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm">Completed</p>
          <h2 className="text-3xl font-bold text-green-600 mt-3">12</h2>
          <p className="text-sm text-green-600 mt-2">Tasks finished</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm">In Progress</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-3">8</h2>
          <p className="text-sm text-blue-600 mt-2">Currently working</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm">Pending</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-3">4</h2>
          <p className="text-sm text-orange-500 mt-2">Waiting to start</p>
        </div>

      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Recent Tasks */}
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800">
              Recent Tasks
            </h2>

            <button className="text-violet-600 text-sm font-semibold hover:text-violet-800">
              View All
            </button>
          </div>

          <div className="space-y-4">

            <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-slate-50">
              <div>
                <h3 className="font-semibold text-slate-800">Complete React Project</h3>
                <p className="text-sm text-slate-500 mt-1">Due: 15 Dec 2026</p>
              </div>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                In Progress
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-slate-50">
              <div>
                <h3 className="font-semibold text-slate-800">Learn Tailwind CSS</h3>
                <p className="text-sm text-slate-500 mt-1">Due: 13 Dec 2026</p>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                Completed
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-slate-50">
              <div>
                <h3 className="font-semibold text-slate-800">Build Task Dashboard</h3>
                <p className="text-sm text-slate-500 mt-1">Due: 18 Dec 2026</p>
              </div>
              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                Pending
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-slate-50">
              <div>
                <h3 className="font-semibold text-slate-800">Practice JavaScript</h3>
                <p className="text-sm text-slate-500 mt-1">Due: 20 Dec 2026</p>
              </div>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                In Progress
              </span>
            </div>

          </div>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">

          <h2 className="text-xl font-bold text-slate-800 mb-6">
            Task Progress
          </h2>

          <div className="flex flex-col items-center py-6">

            <div className="w-40 h-40 rounded-full bg-[conic-gradient(#7c3aed_0%_50%,#e2e8f0_50%_100%)] flex items-center justify-center">
              <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center">
                <h3 className="text-3xl font-bold text-slate-800">50%</h3>
                <p className="text-xs text-slate-500">Completed</p>
              </div>
            </div>

            <p className="text-slate-500 text-sm mt-5">
              Keep going! You're doing great.
            </p>

          </div>

          <div className="space-y-4 mt-4">

            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Completed</span>
              <span className="font-semibold text-green-600">12 Tasks</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-600">In Progress</span>
              <span className="font-semibold text-blue-600">8 Tasks</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Pending</span>
              <span className="font-semibold text-orange-500">4 Tasks</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  )
}
