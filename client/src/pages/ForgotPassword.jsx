import React, { useState } from 'react'
import api from '../configs/api'
const ForgotPassword = () => {

  const [email, setEmail] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { data } = await api.post('/api/users/forgot-password', { email })

alert(data.message)
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>

      <form
        onSubmit={handleSubmit}
        className='bg-white border border-gray-200 rounded-2xl p-8 w-[400px]'
      >

        <h1 className='text-3xl font-semibold text-center'>
          Forgot Password
        </h1>

        <p className='text-sm text-gray-500 text-center mt-2'>
          Enter your email to reset password
        </p>

        <input
          type='email'
          placeholder='Enter your email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='w-full mt-6 border border-gray-300 rounded-full px-5 py-3 outline-none'
          required
        />

        <button
          type='submit'
          className='w-full bg-green-500 text-white rounded-full py-3 mt-5 hover:bg-green-600 transition-all'
        >
          Send Reset Link
        </button>

      </form>

    </div>
  )
}

export default ForgotPassword