// src/features/dashboard/index.ts
import React from 'react'
import UsersFeature from '../users'

const Dashboard: React.FC = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      <section className="bg-white p-4 rounded shadow">
        <p className="text-gray-700">Overview and quick actions.</p>
        <div className="mt-4">
          <UsersFeature />
        </div>
      </section>
    </div>
  )
}

export default Dashboard
