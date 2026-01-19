import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { useNotifications } from '../../utils/notifications'

const AcceptTask = ({data, taskIndex, employeeId}) => {
  const [userData, setUserData] = useContext(AuthContext)
  const { addNotification } = useNotifications()

  const handleTaskStatus = (status) => {
    const updatedUserData = userData.map(emp => {
      if (emp.id === employeeId) {
        const updatedTasks = emp.tasks.map((task, index) => {
          if (index === taskIndex) {
            const updatedTask = {
              ...task,
              active: false,
              completed: status === 'completed',
              failed: status === 'failed',
              completedDate: status === 'completed' ? new Date().toISOString().split('T')[0] : undefined,
              failedDate: status === 'failed' ? new Date().toISOString().split('T')[0] : undefined
            }
            return updatedTask
          }
          return task
        })
        
        const taskSummary = {
          ...emp.taskSummary,
          active: emp.taskSummary.active - 1,
          completed: status === 'completed' ? emp.taskSummary.completed + 1 : emp.taskSummary.completed,
          failed: status === 'failed' ? emp.taskSummary.failed + 1 : emp.taskSummary.failed
        }
        
        return {
          ...emp,
          tasks: updatedTasks,
          taskSummary
        }
      }
      return emp
    })
    
    setUserData(updatedUserData)
    localStorage.setItem('employees', JSON.stringify(updatedUserData))
    
    if (status === 'completed') {
      addNotification(`Task "${data.title}" marked as completed!`, 'success')
    } else if (status === 'failed') {
      addNotification(`Task "${data.title}" marked as failed.`, 'warning')
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      'Development': 'bg-blue-500',
      'Design': 'bg-purple-500',
      'Testing': 'bg-green-500',
      'Documentation': 'bg-yellow-500',
      'Bug Fix': 'bg-red-500',
      'Management': 'bg-indigo-500',
      'Database': 'bg-orange-500',
      'Security': 'bg-pink-500',
      'DevOps': 'bg-teal-500'
    }
    return colors[category] || 'bg-gray-500'
  }

  return (
    <div className='flex-shrink-0 h-full w-[320px] bg-gradient-to-br from-yellow-500/90 to-yellow-600/90 backdrop-blur-sm border border-yellow-400/50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105'>
      <div className='flex justify-between items-center mb-4'>
        <span className={`${getCategoryColor(data.category)} text-white px-3 py-1 rounded-full text-xs font-medium`}>
          {data.category}
        </span>
        <div className='text-right'>
          <span className='text-white/80 text-sm bg-black/20 px-2 py-1 rounded block'>
            {new Date(data.date).toLocaleDateString()}
          </span>
          {data.acceptedDate && (
            <span className='text-white/60 text-xs bg-black/20 px-2 py-1 rounded block mt-1'>
              Accepted: {new Date(data.acceptedDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
      
      <h2 className='text-xl font-semibold text-white mb-3 leading-tight'>
        {data.title}
      </h2>
      
      <p className='text-white/90 text-sm mb-4 leading-relaxed line-clamp-3'>
        {data.description}
      </p>
      
      <div className='mt-auto space-y-2'>
        <button 
          onClick={() => handleTaskStatus('completed')}
          className='w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2'
        >
          <svg className='w-4 h-4' fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>Mark Complete</span>
        </button>
        
        <button 
          onClick={() => handleTaskStatus('failed')}
          className='w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2'
        >
          <svg className='w-4 h-4' fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span>Mark Failed</span>
        </button>
      </div>
    </div>
  )
}

export default AcceptTask