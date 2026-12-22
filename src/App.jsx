import React, { useState } from 'react'
import { Outlet } from "react-router-dom"
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'

function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev)
  }

  return (
    <>
      {/* Pass state and toggle function to Navbar */}
      <Navbar toggleSidebar={toggleSidebar} isOpen={isSidebarOpen} />
      
      {/* Pass state and toggle function to Sidebar */}
      <Sidebar toggleSidebar={toggleSidebar} isOpen={isSidebarOpen} />
      
      {/* Content push adjustment */}
      <div style={{
        transition: 'padding-left 0.3s ease',
        // paddingLeft: isSidebarOpen ? '290px' : '0px'
      }}>
        <Outlet />
      </div>
    </>
  )
}

export default Layout