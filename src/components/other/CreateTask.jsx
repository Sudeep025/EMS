import React, { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { useNotifications } from '../../utils/notifications'

const CreateTask = () => {
    const [userData, setUserData] = useContext(AuthContext)
    const { addNotification } = useNotifications()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [errors, setErrors] = useState({})
    const [successMessage, setSuccessMessage] = useState('')

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')

    const categories = [
        'Development', 'Design', 'Testing', 'Documentation', 
        'Bug Fix', 'Management', 'Database', 'Security', 'DevOps'
    ]

    const validateForm = () => {
        const newErrors = {}
        
        if (!taskTitle.trim()) {
            newErrors.taskTitle = 'Task title is required'
        } else if (taskTitle.trim().length < 3) {
            newErrors.taskTitle = 'Task title must be at least 3 characters'
        }
        
        if (!taskDescription.trim()) {
            newErrors.taskDescription = 'Task description is required'
        } else if (taskDescription.trim().length < 10) {
            newErrors.taskDescription = 'Task description must be at least 10 characters'
        }
        
        if (!taskDate) {
            newErrors.taskDate = 'Due date is required'
        } else if (new Date(taskDate) < new Date().setHours(0,0,0,0)) {
            newErrors.taskDate = 'Due date cannot be in the past'
        }
        
        if (!assignTo.trim()) {
            newErrors.assignTo = 'Employee assignment is required'
        } else {
            const employeeExists = userData.some(emp => 
                emp.firstname.toLowerCase() === assignTo.toLowerCase()
            )
            if (!employeeExists) {
                newErrors.assignTo = 'Employee not found'
            }
        }
        
        if (!category) {
            newErrors.category = 'Category is required'
        }
        
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const submitHandler = async (e) => {
       e.preventDefault()
        setErrors({})
        setSuccessMessage('')
        
        if (!validateForm()) {
            return
        }
        
        setIsSubmitting(true)
        
        try {
            const newTask = {
                title: taskTitle.trim(),
                description: taskDescription.trim(),
                date: taskDate,
                category,
                assignTo: assignTo.trim(),
                active: false,
                newTask: true,
                failed: false,
                completed: false,
                createdAt: new Date().toISOString().split('T')[0]
            }

            const updatedData = userData.map(emp => {
                if (emp.firstname.toLowerCase() === assignTo.toLowerCase()) {
                    return {
                        ...emp,
                        tasks: [...emp.tasks, newTask],
                        taskSummary: {
                            ...emp.taskSummary,
                            newTask: emp.taskSummary.newTask + 1
                        }
                    }
                }
                return emp
            })
            
            setUserData(updatedData)
            localStorage.setItem('employees', JSON.stringify(updatedData))
            
            setSuccessMessage(`Task "${taskTitle}" has been successfully assigned to ${assignTo}`)
            addNotification(`Task "${taskTitle}" assigned to ${assignTo} successfully!`, 'success')
            
            // Reset form
setTaskTitle('')
setCategory('')
            setAssignTo('')
setTaskDate('')
setTaskDescription('')

        } catch (error) {
            setErrors({ general: 'Failed to create task. Please try again.' })
        } finally {
            setIsSubmitting(false)
        }
    }
  return (
        <div className='bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 mt-6'>
            <div className='mb-6'>
                <h2 className='text-2xl font-bold text-white mb-2'>Create New Task</h2>
                <p className='text-gray-400'>Assign tasks to your team members</p>
            </div>

            {successMessage && (
                <div className='bg-green-500/20 border border-green-500/50 text-green-200 px-4 py-3 rounded-lg mb-6'>
                    {successMessage}
                </div>
            )}

            {errors.general && (
                <div className='bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-6'>
                    {errors.general}
                </div>
            )}

            <form onSubmit={submitHandler} className='space-y-6'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                    <div className='space-y-4'>
                     <div>
                            <label className='block text-sm font-medium text-gray-300 mb-2'>
                                Task Title *
                            </label>
                        <input 
                        value={taskTitle}
                                onChange={(e) => setTaskTitle(e.target.value)}
                                className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 ${
                                    errors.taskTitle ? 'border-red-500' : 'border-white/20'
                                }`}
                                type="text" 
                                placeholder='Enter task title'
                                disabled={isSubmitting}
                            />
                            {errors.taskTitle && (
                                <p className='text-red-400 text-sm mt-1'>{errors.taskTitle}</p>
                            )}
                    </div>

                    <div>
                            <label className='block text-sm font-medium text-gray-300 mb-2'>
                                Due Date *
                            </label>
                        <input
                        value={taskDate}
                                onChange={(e) => setTaskDate(e.target.value)}
                                className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 ${
                                    errors.taskDate ? 'border-red-500' : 'border-white/20'
                                }`}
                                type="date"
                                disabled={isSubmitting}
                            />
                            {errors.taskDate && (
                                <p className='text-red-400 text-sm mt-1'>{errors.taskDate}</p>
                            )}
                        </div>

                        <div>
                            <label className='block text-sm font-medium text-gray-300 mb-2'>
                                Assign To *
                            </label>
                            <select
                                value={assignTo}
                                onChange={(e) => setAssignTo(e.target.value)}
                                className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 ${
                                    errors.assignTo ? 'border-red-500' : 'border-white/20'
                                }`}
                                disabled={isSubmitting}
                            >
                                <option value='' className='bg-gray-800'>Select Employee</option>
                                {userData?.map((emp) => (
                                    <option key={emp.id} value={emp.firstname} className='bg-gray-800'>
                                        {emp.firstname}
                                    </option>
                                ))}
                            </select>
                            {errors.assignTo && (
                                <p className='text-red-400 text-sm mt-1'>{errors.assignTo}</p>
                            )}
                        </div>

                        <div>
                            <label className='block text-sm font-medium text-gray-300 mb-2'>
                                Category *
                            </label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 ${
                                    errors.category ? 'border-red-500' : 'border-white/20'
                                }`}
                                disabled={isSubmitting}
                            >
                                <option value='' className='bg-gray-800'>Select Category</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat} className='bg-gray-800'>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                            {errors.category && (
                                <p className='text-red-400 text-sm mt-1'>{errors.category}</p>
                            )}
                        </div>
                    </div>

                    <div className='space-y-4'>
                    <div>
                            <label className='block text-sm font-medium text-gray-300 mb-2'>
                                Task Description *
                            </label>
                            <textarea
                                value={taskDescription}
                                onChange={(e) => setTaskDescription(e.target.value)}
                                className={`w-full h-48 px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 resize-none ${
                                    errors.taskDescription ? 'border-red-500' : 'border-white/20'
                                }`}
                                placeholder='Enter detailed task description...'
                                disabled={isSubmitting}
                            />
                            {errors.taskDescription && (
                                <p className='text-red-400 text-sm mt-1'>{errors.taskDescription}</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className='flex justify-end pt-4'>
                    <button 
                        type="submit"
                        disabled={isSubmitting}
                        className='bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 flex items-center space-x-2'
                    >
                        {isSubmitting ? (
                            <>
                                <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white'></div>
                                <span>Creating Task...</span>
                            </>
                        ) : (
                            <>
                                <svg className='w-5 h-5' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                <span>Create Task</span>
                            </>
                        )}
                    </button>
               </div>
            </form> 
        </div>
  )
}

export default CreateTask