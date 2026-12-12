import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

export default function MainLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      {/* Page content yahan change hoga */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}