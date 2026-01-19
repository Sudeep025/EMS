import React from 'react'

const CompleteTask = ({data}) => {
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
    <div className='flex-shrink-0 h-full w-[320px] bg-gradient-to-br from-green-500/90 to-green-600/90 backdrop-blur-sm border border-green-400/50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105'>
      <div className='flex justify-between items-center mb-4'>
        <span className={`${getCategoryColor(data.category)} text-white px-3 py-1 rounded-full text-xs font-medium`}>
          {data.category}
        </span>
        <div className='text-right'>
          <span className='text-white/80 text-sm bg-black/20 px-2 py-1 rounded block'>
            {new Date(data.date).toLocaleDateString()}
          </span>
          {data.completedDate && (
            <span className='text-white/60 text-xs bg-black/20 px-2 py-1 rounded block mt-1'>
              Completed: {new Date(data.completedDate).toLocaleDateString()}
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
      
      <div className='mt-auto'>
        <div className='w-full bg-green-600/80 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center space-x-2'>
          <svg className='w-4 h-4' fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>Task Completed</span>
        </div>
      </div>
    </div>
  )
}

export default CompleteTask