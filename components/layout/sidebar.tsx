import React from 'react'

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-900 text-white p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Clinic</h1>
      </div>
      <nav className="space-y-4">
        <div className="px-4 py-2 rounded bg-gray-800 cursor-pointer hover:bg-gray-700">
          <p className="font-medium">Dashboard</p>
        </div>
        <div className="px-4 py-2 rounded cursor-pointer hover:bg-gray-800">
          <p>Appointments</p>
        </div>
        <div className="px-4 py-2 rounded cursor-pointer hover:bg-gray-800">
          <p>Patients</p>
        </div>
        <div className="px-4 py-2 rounded cursor-pointer hover:bg-gray-800">
          <p>Doctors</p>
        </div>
        <div className="px-4 py-2 rounded cursor-pointer hover:bg-gray-800">
          <p>Settings</p>
        </div>
      </nav>
    </div>
  )
}

export default Sidebar
