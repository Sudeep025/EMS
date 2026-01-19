import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = ({data}) => {
    const [userData, setUserData] = useContext(AuthContext)
    const [sortBy, setSortBy] = useState('name')
    const [filterBy, setFilterBy] = useState('all')

    const getTotalTasks = (employee) => {
        return employee.taskSummary.newTask + employee.taskSummary.active + 
               employee.taskSummary.completed + employee.taskSummary.failed
    }

    const getCompletionRate = (employee) => {
        const total = getTotalTasks(employee)
        if (total === 0) return 0
        return Math.round((employee.taskSummary.completed / total) * 100)
    }

    const filteredAndSortedData = userData
        .filter(emp => {
            if (filterBy === 'all') return true
            if (filterBy === 'active') return emp.taskSummary.active > 0
            if (filterBy === 'overdue') return emp.taskSummary.newTask > 0
            return true
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.firstname.localeCompare(b.firstname)
                case 'total':
                    return getTotalTasks(b) - getTotalTasks(a)
                case 'completion':
                    return getCompletionRate(b) - getCompletionRate(a)
                default:
                    return 0
            }
        })

    const totalStats = userData.reduce((acc, emp) => ({
        new: acc.new + emp.taskSummary.newTask,
        active: acc.active + emp.taskSummary.active,
        completed: acc.completed + emp.taskSummary.completed,
        failed: acc.failed + emp.taskSummary.failed
    }), { new: 0, active: 0, completed: 0, failed: 0 })

    return (
        <div className='bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 mt-6'>
            <div className='flex items-center justify-between mb-6'>
                <div>
                    <h2 className='text-2xl font-bold text-white mb-2'>Team Overview</h2>
                    <p className='text-gray-400'>Monitor all employee task progress</p>
                </div>
                
                <div className='flex space-x-4'>
                    <select
                        value={filterBy}
                        onChange={(e) => setFilterBy(e.target.value)}
                        className='px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500'
                    >
                        <option value='all'>All Employees</option>
                        <option value='active'>Active Tasks</option>
                        <option value='overdue'>Has New Tasks</option>
                    </select>
                    
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className='px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500'
                    >
                        <option value='name'>Sort by Name</option>
                        <option value='total'>Sort by Total Tasks</option>
                        <option value='completion'>Sort by Completion Rate</option>
                    </select>
                </div>
            </div>

            {/* Summary Stats */}
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
                <div className='bg-blue-500/20 border border-blue-500/50 rounded-lg p-4'>
                    <div className='text-2xl font-bold text-blue-400'>{totalStats.new}</div>
                    <div className='text-sm text-gray-300'>New Tasks</div>
                </div>
                <div className='bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4'>
                    <div className='text-2xl font-bold text-yellow-400'>{totalStats.active}</div>
                    <div className='text-sm text-gray-300'>Active Tasks</div>
                </div>
                <div className='bg-green-500/20 border border-green-500/50 rounded-lg p-4'>
                    <div className='text-2xl font-bold text-green-400'>{totalStats.completed}</div>
                    <div className='text-sm text-gray-300'>Completed</div>
                </div>
                <div className='bg-red-500/20 border border-red-500/50 rounded-lg p-4'>
                    <div className='text-2xl font-bold text-red-400'>{totalStats.failed}</div>
                    <div className='text-sm text-gray-300'>Failed</div>
                </div>
            </div>

            {/* Employee Table */}
            <div className='overflow-x-auto'>
                <table className='w-full'>
                    <thead>
                        <tr className='border-b border-white/10'>
                            <th className='text-left py-4 px-4 text-white font-semibold'>Employee</th>
                            <th className='text-center py-4 px-4 text-blue-400 font-semibold'>New</th>
                            <th className='text-center py-4 px-4 text-yellow-400 font-semibold'>Active</th>
                            <th className='text-center py-4 px-4 text-green-400 font-semibold'>Completed</th>
                            <th className='text-center py-4 px-4 text-red-400 font-semibold'>Failed</th>
                            <th className='text-center py-4 px-4 text-white font-semibold'>Total</th>
                            <th className='text-center py-4 px-4 text-white font-semibold'>Completion Rate</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAndSortedData.map((employee, idx) => {
                            const total = getTotalTasks(employee)
                            const completionRate = getCompletionRate(employee)

  return (
                                <tr key={idx} className='border-b border-white/5 hover:bg-white/5 transition-colors'>
                                    <td className='py-4 px-4'>
                                        <div className='flex items-center space-x-3'>
                                            <div className='w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center'>
                                                <span className='text-white font-semibold text-sm'>
                                                    {employee.firstname.charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                            <span className='text-white font-medium'>{employee.firstname}</span>
                                        </div>
                                    </td>
                                    <td className='text-center py-4 px-4'>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            employee.taskSummary.newTask > 0 
                                                ? 'bg-blue-500/20 text-blue-400' 
                                                : 'bg-gray-500/20 text-gray-400'
                                        }`}>
                                            {employee.taskSummary.newTask}
                                        </span>
                                    </td>
                                    <td className='text-center py-4 px-4'>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            employee.taskSummary.active > 0 
                                                ? 'bg-yellow-500/20 text-yellow-400' 
                                                : 'bg-gray-500/20 text-gray-400'
                                        }`}>
                                            {employee.taskSummary.active}
                                        </span>
                                    </td>
                                    <td className='text-center py-4 px-4'>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            employee.taskSummary.completed > 0 
                                                ? 'bg-green-500/20 text-green-400' 
                                                : 'bg-gray-500/20 text-gray-400'
                                        }`}>
                                            {employee.taskSummary.completed}
                                        </span>
                                    </td>
                                    <td className='text-center py-4 px-4'>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            employee.taskSummary.failed > 0 
                                                ? 'bg-red-500/20 text-red-400' 
                                                : 'bg-gray-500/20 text-gray-400'
                                        }`}>
                                            {employee.taskSummary.failed}
                                        </span>
                                    </td>
                                    <td className='text-center py-4 px-4'>
                                        <span className='text-white font-medium'>{total}</span>
                                    </td>
                                    <td className='text-center py-4 px-4'>
                                        <div className='flex items-center justify-center space-x-2'>
                                            <div className='w-16 bg-gray-700 rounded-full h-2'>
                                                <div 
                                                    className={`h-2 rounded-full transition-all duration-300 ${
                                                        completionRate >= 80 ? 'bg-green-500' :
                                                        completionRate >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                                                    }`}
                                                    style={{ width: `${completionRate}%` }}
                                                ></div>
        </div>
                                            <span className='text-white text-sm font-medium'>
                                                {completionRate}%
                                            </span>
        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                
                {filteredAndSortedData.length === 0 && (
                    <div className='text-center py-12'>
                        <div className='text-gray-400'>
                            <svg className='w-16 h-16 mx-auto mb-4 opacity-50' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <p className='text-lg font-medium'>No employees found</p>
                            <p className='text-sm'>Try adjusting your filters</p>
                        </div>
                    </div>
                )}
        </div>
    </div>
  )
}

export default AllTask