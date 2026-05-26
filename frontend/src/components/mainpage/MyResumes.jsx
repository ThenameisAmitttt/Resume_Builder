import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function MyResumes() {

  const user = JSON.parse(localStorage.getItem("user"))
    const [resumes, setResumes] = useState([])
    const navigate = useNavigate()

  useEffect(()=>{
    async function fetchResumes(){

   const res = await fetch(
      `http://127.0.0.1:8000/api/resumes/user/${user.user_id}/`
   )

   const data = await res.json()
   setResumes(data)

   console.log(data)

  }
   fetchResumes()
  },[])

  // view resume

  function handleView(resume){

  localStorage.setItem(
    "selectedResume",
    JSON.stringify(resume)
  )

  navigate("/preview")
}

//edit resume

function handleEdit(resume){

  localStorage.setItem(
    "editResume",
    JSON.stringify(resume)
  )

  navigate(`/editor/${resume.template}/${resume.id}`)
}

//delete resume

async function handleDelete(id){

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this resume?"
  )

  if(!confirmDelete) return

  try {

    const res = await fetch(
      `http://127.0.0.1:8000/api/resumes/delete/${id}/`,
      {
        method:"DELETE"
      }
    )

    if(res.ok){

      toast.success("Resume Deleted")

      setResumes(
        resumes.filter((resume)=>resume.id !== id)
      )

    }else{
      toast.error("Failed to delete")
    }

  } catch (error) {

    console.log(error)
    toast.error("Something went wrong")
  }
}


  return (
    <div>
        <div className='flex '>

        <Sidebar />
        <div className="flex-1 flex-col">

        {/* Top Header */}
        <header className="bg-blue-600 text-white p-4 text-xl font-semibold">
          User Dashboard
        </header>

       

          {/* Resume List */}
  <div className='bg-white rounded-xl shadow p-6'>

    <h2 className='text-2xl font-bold mb-6'>
      My Resumes
    </h2>

    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>

      {resumes.map((resume) => (

        <div
          key={resume.id}
          className='border p-5 rounded-xl hover:shadow-lg transition'
        >

          <h3 className='text-xl font-semibold'>
            {resume.title}
          </h3>

          <p className='text-slate-500 mt-2'>
            Resume ID: {resume.id}
          </p>
          <p className='text-slate-500 mt-2'>
           Last Updated: {
          new Date(resume.updated_at).toLocaleString('en-IN', {
           day: '2-digit',
           month: 'short',
           year: 'numeric',
           hour: '2-digit',
           minute: '2-digit',
         })
  }
</p>

          <div className='flex gap-3 mt-5 flex-wrap'>

  <button
    onClick={()=>handleView(resume)}
    className='bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer'
  >
    View
  </button>

  <button
    onClick={()=>handleEdit(resume)}
    className='bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer'
  >
    Edit
  </button>

  <button
    onClick={()=>handleDelete(resume.id)}
    className='bg-red-600 text-white px-4 py-2 rounded-lg cursor-pointer'
  >
    Delete
  </button>

</div>

        </div>

      ))}

    </div>

  </div>
      </div>
        </div>
    </div>
  )
}
