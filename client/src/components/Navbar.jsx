import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {



  return (
    <nav className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 shadow-lg py-4 px-8 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="12" fill="#fff"/>
          <path d="M7 16V14H17V16" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7 10V8C7 6.89543 7.89543 6 9 6H15C16.1046 6 17 6.89543 17 8V10" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-white text-2xl font-bold tracking-wide">CarRental</span>
      </div>
      <ul className="flex gap-8">
        <li>
          <Link to="/" className="text-white text-lg font-medium px-3 py-2 rounded transition duration-200 hover:bg-white hover:text-blue-600 hover:shadow-md">Home</Link>
        </li>
        <li>
          <Link to="/dashboard" className="text-white text-lg font-medium px-3 py-2 rounded transition duration-200 hover:bg-white hover:text-indigo-600 hover:shadow-md">Dashboard</Link>
        </li>
        <li>
          <Link to="/mybooking" className="text-white text-lg font-medium px-3 py-2 rounded transition duration-200 hover:bg-white hover:text-purple-600 hover:shadow-md">My Bookings</Link>
        </li>
        <li>
          <Link to="/contact" className="text-white text-lg font-medium px-3 py-2 rounded transition duration-200 hover:bg-white hover:text-pink-600 hover:shadow-md">Contact</Link>
        </li>
        <li>
          <Link to="/services" className="text-white text-lg font-medium px-3 py-2 rounded transition duration-200 hover:bg-white hover:text-green-600 hover:shadow-md">Services</Link>
        </li>
      </ul>
  // ...existing code...
    </nav>

  )
}

export default Navbar