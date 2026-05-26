import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import ModernTemplate from "../Templates/ModernTemplate"
import ClassicTemplate from "../Templates/ClassicTemplate"

export default function () {
  const user = JSON.parse(localStorage.getItem("user"))
  const [resumes, setResumes] = useState([])
  const [latestResume, setLatestResume] = useState(null)
  const navigate = useNavigate()


  const templates = {
  modern: ModernTemplate,
  classic: ClassicTemplate
}
  useEffect(()=>{
async function fetchResumes(){

   const res = await fetch(
      `http://127.0.0.1:8000/api/resumes/user/${user.user_id}/`
   )

   const data = await res.json()

   if(data.length > 0){

      const sorted = data.sort(
        (a,b) =>
          new Date(b.updated_at) - new Date(a.updated_at)
      )

      setLatestResume(sorted[0])
    }
   setResumes(data)


  }
   fetchResumes()
  },[])

  

  return (
    <div>
        <div className='flex '>

        <Sidebar />
        <div className="flex-1 flex-col">

        {/* Top Header */}
<header className="bg-blue-600 text-white p-4 text-xl font-semibold">
  User Dashboard
</header>

<div className='p-6 bg-slate-100 min-h-screen'>

  {/* Welcome Card */}
  <div className='bg-white rounded-xl shadow p-6 mb-6'>
    <h1 className='text-3xl font-bold'>
      Hello There, {user.username} 👋
    </h1>

    <p className='text-slate-500 mt-2'>
      Welcome back to your dashboard
    </p>
  </div>

  {/* Stats */}
  <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-6'>

    <div className='bg-white p-6 rounded-xl shadow'>
      <h2 className='text-slate-500'>Total Resumes</h2>

      <p className='text-4xl font-bold mt-2'>
        {resumes.length}
      </p>
    </div>

    <div className='bg-white p-6 rounded-xl shadow'>
      <h2 className='text-slate-500'>Latest Resume</h2>

      <p className='text-xl font-semibold mt-2'>
        {resumes[0]?.title || "No Resume Yet"}
      </p>
    </div>

    <div className='bg-white p-6 rounded-xl shadow'>
      <h2 className='text-slate-500'>Account Email</h2>

      <p className='mt-2 font-medium'>
        {user.email}
      </p>
    </div>

  </div>


  {latestResume && (

  <div className="bg-white p-6 rounded-xl shadow mt-6">

    <h2 className="text-2xl font-bold mb-5">
      Last Resume You Worked On
    </h2>

    <div className="flex gap-6 items-start">

      {/* Mini Resume Preview */}
      <div className="w-[260px] h-[360px] overflow-hidden border rounded-lg shadow bg-white scale-[0.45] origin-top-left">

        {
          React.createElement(
            templates[latestResume.template],
            { data: latestResume }
          )
        }

      </div>

      {/* Details */}
      <div className="flex-1">

        <h3 className="text-2xl font-semibold">
          {latestResume.title}
        </h3>

        <p className="text-slate-500 mt-2">
          Template: {latestResume.template}
        </p>

        <p className="text-slate-500 mt-2">
          Last Updated:
          {" "}
          {
            new Date(
              latestResume.updated_at
            ).toLocaleString("en-IN")
          }
        </p>

        <button
          onClick={() =>
            navigate(
              `/editor/${latestResume.template}/${latestResume.id}`
            )
          }
          className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg cursor-pointer"
        >
          Continue Editing
        </button>

      </div>

    </div>

  </div>
)}



</div>

       

      </div>
        </div>
    </div>
  )
}
