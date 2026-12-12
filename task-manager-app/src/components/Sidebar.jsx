import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ListTodo,
  ClipboardList,
  Settings,
  CheckCircle2,
  UserCircle
} from 'lucide-react'

export default function Sidebar() {

  const navItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
      end: true
    },
    {
      name: 'All Tasks',
      path: '/alltask',
      icon: ListTodo
    },
    {
      name: 'My Tasks',
      path: '/mytask',
      icon: ClipboardList
    },
    {
      name: 'Settings',
      path: '/setting',
      icon: Settings
    }
  ]

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col px-5 py-7">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="bg-violet-600 p-2 rounded-xl">
          <CheckCircle2 size={25} />
        </div>

        <h1 className="text-2xl font-bold tracking-wide">
          Task<span className="text-violet-400">Flow</span>
        </h1>
      </div>

      {/* Navigation */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 mb-4">
          Menu
        </p>

        <nav className="flex flex-col gap-2">

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${
                    isActive
                      ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/30'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </NavLink>
            )
          })}

        </nav>
      </div>

      {/* Bottom Profile */}
      <div className="mt-auto border-t border-slate-800 pt-5">
        <div className="flex items-center gap-3 px-2">
          <UserCircle size={38} className="text-violet-400" />

          <div>
            <h3 className="text-sm font-semibold">My Account</h3>
            <p className="text-xs text-slate-500">Task Manager</p>
          </div>
        </div>
      </div>

    </aside>
  )
}