import React from 'react';

const TaskListNumbers = ({data}) => {
    const stats = [
        {
            label: 'New Tasks',
            value: data.taskSummary.newTask,
            color: 'from-blue-500 to-blue-600',
            icon: (
                <svg className='w-6 h-6' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
            )
        },
        {
            label: 'Active Tasks',
            value: data.taskSummary.active,
            color: 'from-yellow-500 to-yellow-600',
            icon: (
                <svg className='w-6 h-6' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            label: 'Completed Tasks',
            value: data.taskSummary.completed,
            color: 'from-green-500 to-green-600',
            icon: (
                <svg className='w-6 h-6' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            )
        },
        {
            label: 'Failed Tasks',
            value: data.taskSummary.failed,
            color: 'from-red-500 to-red-600',
            icon: (
                <svg className='w-6 h-6' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            )
        }
    ]

    return ( 
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8'>
            {stats.map((stat, index) => (
                <div 
                    key={index}
                    className={`bg-gradient-to-br ${stat.color} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                >
                    <div className='flex items-center justify-between'>
                        <div>
                            <h2 className='text-3xl font-bold text-white'>{stat.value}</h2>
                            <h3 className='text-white/90 text-lg font-medium'>{stat.label}</h3>
                        </div>
                        <div className='text-white/80'>
                            {stat.icon}
                        </div>
                    </div>
                </div>
            ))}
        </div>
     )
}

export default TaskListNumbers