import React from 'react'
import Sidebar from './sideBar'
import Navbar from './navbar'

export default function Layout({ children }) {
  return (
    <div className='flex h-screen overflow-hidden'>
    <div className="h-screen sticky top-0 z-10 overflow-y-auto sidemode">
      <Sidebar />
    </div>
    <div className='flex-1 flex flex-col h-screen overflow-y-auto'>
      <div className="sticky top-0 z-10">
        <Navbar />
      </div>
        <div>
          {children}
        </div>
      </div>
    </div>
  );
}
