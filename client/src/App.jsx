import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ResumeBuilder from './pages/ResumeBuilder'
import Previewpage from './pages/Previewpage'
import Layout from './pages/Layout'
import { useDispatch } from 'react-redux'
import api from './configs/api'
import { login, setLoading } from './app/features/authSlice'
import { Toaster } from 'react-hot-toast'
import ForgotPassword from './pages/ForgotPassword'

const App = () => {

const dispatch = useDispatch()

const getUserData = async () => {
  const token = localStorage.getItem('token')
  try {
    if(token){
      const { data } = await api.get('/api/users/data', {headers: {Authorization:`Bearer ${token}`}})
      if(data.user){
        dispatch(login({token, user:data.user}))
      }
      dispatch(setLoading(false))
    }else{
      dispatch(setLoading(false))
    }
  } catch (error) {
    dispatch(setLoading(false))
    console.log(error.message)
    
  }
}

useEffect(()=>{
  getUserData()
},[])

  return (
    <>
      <Toaster />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
         <Route path='/forgot-password' element={<ForgotPassword />} />

        {/* ✅ Wrap inside Layout */}
        <Route path='/' element={<Layout />}>
          <Route path='app' element={<Dashboard />} />
          <Route path='index' element={<Dashboard />} />
          <Route path='app/builder/:resumeId' element={<ResumeBuilder />} />
          <Route path='app/view/:resumeId' element={<Previewpage />} />
        </Route>

        {/* ✅ ADD THIS (MAIN FIX) */}
        <Route path='/view/:resumeId' element={<Previewpage />} />

        {/* optional */}
        <Route path='/Layoutview' element={<Layout />} />
      </Routes>
    </>
  )
}

export default App