import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import { ToastContainer } from "react-toastify";
import Dashboard from './component/Dashboard'
import ProtectedRoute from './component/ProtectedRoute'
import PublicRoute from './component/PublicRoute'




const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Navigate to='/home' replace />} />
        <Route
          path='/login'
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path='/signup'
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />
        <Route path='/home' element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path='*' element={<Navigate to='/home' replace />} />
      </Routes>
      <>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="colored"
        />
      </>
    </div>
  )
}

export default App
