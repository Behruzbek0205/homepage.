import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()

  const Submit = (e) => {
    e.preventDefault() 
    navigate('/') 
  }

  return (
    <div className='flex items-center justify-center h-screen bg-gray-100'>
      <div className='bg-white p-8 rounded-2xl shadow-lg w-[400px]'>
        <h2 className='text-2xl font-bold mb-6 text-center'>Log In</h2>
        <form onSubmit={Submit} className='flex flex-col gap-4'>
          <input
            type='email'
            placeholder='Email'
            className='border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500'
          />
          <input
            type='password'
            placeholder='Password'
            className='border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500'
          />
          <button
            type='submit'
            className='bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-all'
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
