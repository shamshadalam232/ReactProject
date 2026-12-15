import React from 'react'

export default function Setting({settheme}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Settings
        </h1>
        <p className="text-slate-500 mt-2">
          Manage your account and application preferences.
        </p>
      </div>

      {/* Profile Section */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm mb-6">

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

          {/* Theme Settings */}
          <div>
            <h3 className="font-semibold text-slate-800">
              Appearance Theme
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Customize how TaskFlow looks on your device.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">

              {/* Light Theme */}
              <label className="border-2 border-violet-500 rounded-xl p-4 cursor-pointer hover:bg-violet-50 transition">
                <input
                  type="radio"
                  name="theme"
                  value="light"
                  defaultChecked
                  className="accent-violet-600"
                  onChange={(e) => settheme(e.target.value)}
                />

                <div className="mt-3">
                  <div className="h-16 rounded-lg bg-slate-100 border border-slate-200 p-2">
                    <div className="h-2 w-1/2 bg-slate-300 rounded"></div>
                    <div className="h-7 bg-white rounded mt-2"></div>
                  </div>
                  <h4 className="font-semibold text-slate-800 mt-3">
                    Light Mode
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Clean and bright appearance.
                  </p>
                </div>
              </label>

              {/* Dark Theme */}
              <label className="border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-violet-500 transition">
                <input
                  type="radio"
                  name="theme"
                  value="dark"
                  className="accent-violet-600"
                  onChange={(e) => settheme(e.target.value)}
                />

                <div className="mt-3">
                  <div className="h-16 rounded-lg bg-slate-900 border border-slate-700 p-2">
                    <div className="h-2 w-1/2 bg-slate-600 rounded"></div>
                    <div className="h-7 bg-slate-700 rounded mt-2"></div>
                  </div>
                  <h4 className="font-semibold text-slate-800 mt-3">
                    Dark Mode
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Comfortable dark appearance.
                  </p>
                </div>
              </label>

              {/* System Theme */}
              <label className="border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-violet-500 transition">
                <input
                  type="radio"
                  name="theme"
                  value="system"
                  className="accent-violet-600"
                  onChange={(e) => settheme(e.target.value)}
                />

                <div className="mt-3">
                  <div className="h-16 rounded-lg bg-gradient-to-r from-slate-100 to-slate-900 border border-slate-200 p-2">
                    <div className="h-2 w-1/2 bg-violet-400 rounded"></div>
                    <div className="h-7 bg-white/70 rounded mt-2"></div>
                  </div>
                  <h4 className="font-semibold text-slate-800 mt-3">
                    System Default
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Follow your device theme.
                  </p>
                </div>
              </label>

            </div>
          </div>

          <div className="border-t border-slate-100"></div>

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