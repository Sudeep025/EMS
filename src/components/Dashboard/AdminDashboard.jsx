import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = (props) => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900'>
      <Header changeUser={props.changeUser} />
      
      <main className='px-6 pb-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-8'>
            <h2 className='text-2xl font-bold text-white mb-2'>Admin Dashboard</h2>
            <p className='text-gray-400'>Manage tasks and monitor team performance</p>
          </div>
          
          <CreateTask />
          <AllTask />
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard