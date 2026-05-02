import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ResumeBuilder from './pages/ResumeBuilder'
import Previewpage from './pages/Previewpage'
import Layout from './pages/Layout'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />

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
  )
}

export default App