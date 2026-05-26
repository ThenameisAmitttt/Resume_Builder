
import React, { useState } from 'react'
import { Input } from '../ui/input'
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({
    name: "", email: "", password: ""
  })

  function handleChange(e)
  {
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  //https://69cd263addc3cabb7bd22de9.mockapi.io/users

async function handleSubmit(e)
{
  e.preventDefault();

  if(!formData.name || !formData.email || !formData.password)
  {
    toast.error("All Fields are Required")
    return;
  }

  try {

    const res = await fetch(
      "http://127.0.0.1:8000/api/accounts/register/",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          username: formData.name,
          email: formData.email,
          password: formData.password
        })
      }
    )

    const data = await res.json()

    if(res.ok)
    {
      toast.success("Registration Successful")

      setFormData({
        name:"",
        email:"",
        password:""
      })
    }
    else{
      toast.error("Something went wrong")
      console.log(data)
    }

  } catch (error) {
  console.log(error)
  toast.error(error.message)
}
}

  return (
    <div className='h-screen w-screen flex justify-center items-center bg-linear-to-b from-teal-500 from-50% to-gray-200 to-50%'>

      <form action="" className='p-8 shadow space-y-8 sm:[25%] md:w-[30%] rounded bg-gray-50' onSubmit={handleSubmit}>
        <h1 className='text-2xl font-semibold mb-5'>Registration Form</h1>

        <div className='flex flex-col'>
          <label htmlFor="">UserName</label>
          <Input type="text" name="name" id="" value={formData.name} onChange={handleChange} className='border p-2 rounded border-gray focus-within:outline-0' />
        </div>


        <div className='flex flex-col'>
          <label htmlFor="">Email</label>
          <Input type="email" name="email" id="" value={formData.email} onChange={handleChange} className='border p-2 rounded border-gray focus-within:outline-0' />
        </div>
        <div className='flex flex-col'>


          <label htmlFor="">Password</label>
          <Input type="password" name="password" id="" value={formData.password} onChange={handleChange} className='border p-2 rounded border-gray focus-within:outline-0' />
        </div>

        <div className='flex flex-col'>
          <button className='bg-teal-700 text-white p-3 font-bold hover:bg-teal-500 cursor-pointer '>Register</button>
        </div>

        <p className='text-sm text-center'> 
          already have an account? <NavLink to="/login" className="text-teal-700 font-bold">Login</NavLink>
        </p>
      </form>
    </div>
  )
}
