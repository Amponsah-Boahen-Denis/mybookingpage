import React from 'react'

interface StatCardProps {
  title?: string
  value?: string | number
  icon?: string
}

const StatCard = ({ 
  title = "Total Appointments", 
  value = "124",
  icon = "📅"
}: StatCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  )
}

export default StatCard