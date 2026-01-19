import React, { useState, useEffect } from 'react'; 

const Header = (props) => {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    
    return () => clearInterval(timer)
  }, [])

  const getGreeting = () => {
    const hour = currentTime.getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  const formatTime = () => {
    return currentTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const formatDate = () => {
    return currentTime.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const logOutUser = () => {
    localStorage.removeItem('loggedInUser')
    props.changeUser()
    setIsDropdownOpen(false)
  }

  const username = props.data ? props.data.firstname : 'Admin'
  const userRole = props.data ? 'Employee' : 'Administrator'

  return ( 
    <header className='bg-white/5 backdrop-blur-sm border-b border-white/10 p-6'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center space-x-6'>
          <div>
            <h1 className='text-2xl font-medium text-white'>
              {getGreeting()}, <br />
              <span className='text-3xl font-semibold text-emerald-400'>{username} 👋</span>
            </h1>
            <p className='text-gray-400 text-sm mt-1'>{userRole}</p>
          </div>
          
          <div className='hidden md:block text-right'>
            <p className='text-white font-medium'>{formatTime()}</p>
            <p className='text-gray-400 text-sm'>{formatDate()}</p>
          </div>
        </div>
        
        <div className='relative'>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className='flex items-center space-x-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-4 py-2 transition-all duration-200'
          >
            <div className='w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center'>
              <span className='text-white font-semibold text-sm'>
                {username.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className='text-left'>
              <p className='text-white font-medium text-sm'>{username}</p>
              <p className='text-gray-400 text-xs'>{userRole}</p>
            </div>
            <svg 
              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {isDropdownOpen && (
            <div className='absolute right-0 mt-2 w-48 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg shadow-xl z-50'>
              <div className='py-2'>
                <div className='px-4 py-2 border-b border-white/10'>
                  <p className='text-white font-medium'>{username}</p>
                  <p className='text-gray-400 text-sm'>{userRole}</p>
                </div>
                <button
                  onClick={logOutUser}
                  className='w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/20 transition-colors duration-200 flex items-center space-x-2'
                >
                  <svg className='w-4 h-4' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header;