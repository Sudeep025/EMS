import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {
    return ( 
        <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900'>
            <Header changeUser={props.changeUser} data={props.data}/>
            
            <main className='px-6 pb-6'>
                <div className='max-w-7xl mx-auto'>
                    <div className='mb-8'>
                        <h2 className='text-2xl font-bold text-white mb-2'>Task Overview</h2>
                        <p className='text-gray-400'>Monitor and manage your assigned tasks</p>
                    </div>
                    
                    <TaskListNumbers data={props.data} />
                    
                    <div className='mt-8'>
                        <div className='flex items-center justify-between mb-6'>
                            <h3 className='text-xl font-semibold text-white'>Your Tasks</h3>
                            <div className='text-sm text-gray-400'>
                                Total: {props.data.tasks.length} tasks
                            </div>
                        </div>
                        
                        <TaskList data={props.data}/>
                    </div>
                </div>
            </main>
        </div>
     )
}

export default EmployeeDashboard