import React, { useState } from 'react';
import { useNotifications } from '../../utils/notifications';

const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [errors, setErrors] = useState({})
    const { addNotification } = useNotifications()

    const validateForm = () => {
        const newErrors = {}
        
        if (!email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Please enter a valid email'
        }
        
        if (!password.trim()) {
            newErrors.password = 'Password is required'
        } else if (password.length < 3) {
            newErrors.password = 'Password must be at least 3 characters'
        }
        
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const submitHandler = async (e) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }
        
        setIsLoading(true)
        setErrors({})
        
        try {
            await handleLogin(email, password)
            setEmail("")
            setPassword("")
        } catch (error) {
            setErrors({ general: 'Login failed. Please try again.' })
            addNotification('Login failed. Please check your credentials.', 'error')
        } finally {
            setIsLoading(false)
        }
    }

    return ( 
        <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 flex items-center justify-center p-4'>
            <div className='bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 w-full max-w-md shadow-2xl'>
                <div className='text-center mb-8'>
                    <h1 className='text-3xl font-bold text-white mb-2'>Welcome Back</h1>
                    <p className='text-gray-300'>Sign in to your EMS account</p>
                </div>
                
                {errors.general && (
                    <div className='bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-4'>
                        {errors.general}
                    </div>
                )}
                
                <form onSubmit={submitHandler} className='space-y-6'>
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Email Address
                        </label>
                        <input 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                            className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 ${
                                errors.email ? 'border-red-500' : 'border-white/20'
                            }`}
                            type="email" 
                            placeholder='Enter your email'
                            disabled={isLoading}
                        />
                        {errors.email && (
                            <p className='text-red-400 text-sm mt-1'>{errors.email}</p>
                        )}
                    </div>
                    
                    <div>
                        <label className='block text-sm font-medium text-gray-300 mb-2'>
                            Password
                        </label>
                        <input 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                            className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 ${
                                errors.password ? 'border-red-500' : 'border-white/20'
                            }`}
                            type="password" 
                            placeholder='Enter your password'
                            disabled={isLoading}git
                        />
                        {errors.password && (
                            <p className='text-red-400 text-sm mt-1'>{errors.password}</p>
                        )}
                    </div>
                    
                    <button 
                        type="submit"
                        disabled={isLoading}
                        className='w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100'
                    >
                        {isLoading ? (
                            <div className='flex items-center justify-center'>
                                <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
                                Signing in...
                            </div>
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </form>
                
                <div className='mt-8 text-center'>
                    <p className='text-gray-400 text-sm mb-4'>Demo Credentials:</p>
                    <div className='bg-black/20 rounded-lg p-4 text-left'>
                        <p className='text-emerald-400 text-sm font-medium'>Admin:</p>
                        <p className='text-gray-300 text-sm'>Email: admin@me.com</p>
                        <p className='text-gray-300 text-sm'>Password: 123</p>
                        <br />
                        <p className='text-emerald-400 text-sm font-medium'>Employee:</p>
                        <p className='text-gray-300 text-sm'>Email: employee1@example.com</p>
                        <p className='text-gray-300 text-sm'>Password: 123</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Login;