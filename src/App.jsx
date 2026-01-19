import React, { useContext } from 'react';
import './index.css';
import Login from './components/Auth/Login'
import { useState, useEffect } from 'react';
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import { getLocalStorage, setLocalStorage } from './utils/localStorage';
import { AuthContext } from './context/AuthProvider';
import { useNotifications } from './utils/notifications';


const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData,setUserData] = useContext(AuthContext)
  const [isLoading, setIsLoading] = useState(true)
  const { addNotification } = useNotifications()

  useEffect(() => {
    // Initialize localStorage data if not exists
    if (!localStorage.getItem('employees')) {
      setLocalStorage();
    }
    
    // Check for existing login session
    const loggedInUser = localStorage.getItem('loggedInUser')
    if(loggedInUser && loggedInUser !== 'null' && loggedInUser !== '""'){
      try {
        const userData = JSON.parse(loggedInUser)
        setUser(userData.role)
        setLoggedInUserData(userData.data || null)
      } catch (error) {
        console.error('Error parsing logged in user:', error)
        localStorage.removeItem('loggedInUser')
      }
    }
    setIsLoading(false)
  }, [])

  const handleLogin = (email, password) => {
    if (email === 'admin@me.com' && password === '123'){
      const adminData = { role: 'admin', timestamp: Date.now() }
      setUser('admin')
      setLoggedInUserData(null)
      localStorage.setItem('loggedInUser', JSON.stringify(adminData))
      addNotification('Welcome back, Administrator!', 'success')
    } else if(userData){
      const employee = userData.find((e) => e.email === email && e.password === password)
      if(employee){
        const employeeData = { role: 'employee', data: employee, timestamp: Date.now() }
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify(employeeData))
        addNotification(`Welcome back, ${employee.firstname}!`, 'success')
      } else {
        addNotification('Invalid credentials. Please try again.', 'error')
      }
    } else {
      addNotification('Invalid credentials. Please try again.', 'error')
    }
  }

  const handleLogout = () => {
    setUser(null)
    setLoggedInUserData(null)
    localStorage.removeItem('loggedInUser')
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500"></div>
      </div>
    )
  }
  
  return ( 
    <>
      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : (
        user === 'admin' ? (
          <AdminDashboard changeUser={handleLogout} />
        ) : (
          user === 'employee' ? (
            <EmployeeDashboard 
              changeUser={handleLogout} 
              data={loggedInUserData} 
            />
          ) : null
        )
      )}
    </>
  )
}

export default App;