import React from 'react'
import Sidebar from './Sidebar'
import ChooseTemplate from '../ResumeTemplate/ChooseTemplate'

export default function Template() {
  return (
    <div>
          <div className='flex '>

        <Sidebar />
        <div className="flex-1 flex-col">

        {/* Top Header */}
        <header className="bg-blue-600 text-white p-4 text-xl font-semibold">
          User Dashboard
        </header>

       

        <ChooseTemplate/>
      </div>
        </div>
    </div>
  )
}
