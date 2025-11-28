import React from 'react'
import { Routes,Route} from 'react-router-dom'
import Register from './components/Register'
import Home from './components/Home.jsx'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import ProtectedRoute from './ProtectedRoute.jsx'
export default function App() {
  return (
    <div>
      <Navbar/>
        <Routes>
          <Route path="/register" element={<Register/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/" element={<Home/>}/>
          <Route path='/dashboard' element={
            <ProtectedRoute>
              <Dashboard/>
            </ProtectedRoute>
          }/>
        </Routes>
    </div>
  )
}
