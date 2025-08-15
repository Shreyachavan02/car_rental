import React, { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import MyBookings from './pages/MyBookings'
import Contact from './pages/Contact'
import Services from './pages/Services'

const App = () => {
  const [showLogin, setShowLogin] = useState(false)
  const isOwnerPath = useLocation().pathname.startsWith('/owner')

  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard/>} />
  <Route path="/mybooking" element={<MyBookings />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        

      </Routes>
    </>
  )
}

export default App
