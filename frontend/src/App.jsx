import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Portal from './pages/Portal'
import Forgot from './pages/Forgot'
import ResetPassword from './pages/ResetPassword'

export default function App(){
  return (
    <div>
      <nav className="bg-white shadow p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Login System</h1>
          <div className="space-x-4">
            <Link to="/signup" className="text-sky-600">Signup</Link>
            <Link to="/login" className="text-sky-600">Login</Link>
            <Link to="/portal" className="text-sky-600">Portal</Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto p-6">
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/portal" element={<Portal />} />
          <Route path="/forgot" element={<Forgot />} />
          <Route path="/reset/:token" element={<ResetPassword />} />
        </Routes>
      </main>
    </div>
  )
}
