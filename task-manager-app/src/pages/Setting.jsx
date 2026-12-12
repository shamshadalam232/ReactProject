
import React from 'react'

export default function Setting() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Settings
        </h1>
        <p className="text-slate-500 mt-2">
          Manage your account and application preferences.
        </p>
      </div>

      {/* Profile Section */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">

        <h2 className="text-xl font-bold text-slate-800 mb-6">
          Profile Information
        </h2>

        <div className="flex flex-col sm:flex-row items-center gap-5 mb-8">
          <div className="w-20 h-20 rounded-full bg-violet-100 flex items-center justify-center">
            <span className="text-3xl font-bold text-violet-600">S</span>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-bold text-slate-800 text-lg">
              Shamshad Alam
            </h3>
            <p className="text-sm text-slate-500">
              TaskFlow Member
            </p>

            <button className="text-violet-600 text-sm font-semibold mt-2 hover:text-violet-800">
              Change Profile Photo
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Full Name
            </label>
            <input
              type="text"
              defaultValue="Shamshad Alam"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Email Address
            </label>
            <input
              type="email"
              defaultValue="shamshad@example.com"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="Enter phone number"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Role
            </label>
            <input
              type="text"
              defaultValue="User"
              disabled
              className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 text-slate-500 outline-none"
            />
          </div>

        </div>

        <div className="flex justify-end mt-6">
          <button className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl font-medium transition shadow-lg shadow-violet-200">
            Save Changes
          </button>
        </div>

      </div>

      {/* Preferences */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">

        <h2 className="text-xl font-bold text-slate-800 mb-6">
          Preferences
        </h2>

        <div className="space-y-6">

          <div className="flex justify-between items-center gap-4">
            <div>
              <h3 className="font-semibold text-slate-800">
                Email Notifications
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Receive updates about your tasks.
              </p>
            </div>

            <input
              type="checkbox"
              defaultChecked
              className="w-5 h-5 accent-violet-600 cursor-pointer"
            />
          </div>

          <div className="border-t border-slate-100"></div>

          <div className="flex justify-between items-center gap-4">
            <div>
              <h3 className="font-semibold text-slate-800">
                Task Reminders
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Get reminders for upcoming deadlines.
              </p>
            </div>

            <input
              type="checkbox"
              defaultChecked
              className="w-5 h-5 accent-violet-600 cursor-pointer"
            />
          </div>

          <div className="border-t border-slate-100"></div>

          <div className="flex justify-between items-center gap-4">
            <div>
              <h3 className="font-semibold text-slate-800">
                Weekly Summary
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Receive a weekly task progress report.
              </p>
            </div>

            <input
              type="checkbox"
              className="w-5 h-5 accent-violet-600 cursor-pointer"
            />
          </div>

        </div>

      </div>

      {/* Account Settings */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">

        <h2 className="text-xl font-bold text-slate-800 mb-6">
          Account Settings
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

          <div>
            <h3 className="font-semibold text-slate-800">
              Delete Account
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Permanently delete your account and all associated data.
            </p>
          </div>

          <button className="border border-red-200 text-red-600 hover:bg-red-50 px-5 py-3 rounded-xl font-semibold transition">
            Delete Account
          </button>

        </div>

      </div>

    </div>
  )
}
