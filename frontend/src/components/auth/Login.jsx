import React from 'react'
import { Input } from '../ui/input'
import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import toast from 'react-hot-toast'
// import axios from 'axios'

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate =  useNavigate()

    async function handleSubmit(e)
{
  e.preventDefault();

  try {

    const res = await fetch(
      "http://127.0.0.1:8000/api/accounts/login/",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          email,
          password
        })
      }
    )

    const data = await res.json()

    if(res.ok)
    {
      toast.success("Login Successful")
      console.log(data)

      localStorage.setItem(
        "user",
        JSON.stringify(data)
      )

      setTimeout(()=>{
        navigate('/dashboard')
      },1000)
    }
    else{
      toast.error(data.error)
    }

  }catch (error) {
  console.log(error)
  toast.error(error.message)
}
}
   
  return (
    <div className='h-screen w-screen flex justify-center items-center bg-linear-to-b from-teal-500 from-50% to-gray-200 to-50%'>

      <form action="" className='p-8 shadow space-y-8 sm:[25%] md:w-[30%] rounded bg-gray-50' onSubmit={handleSubmit} >
        <h1 className='text-2xl font-semibold mb-5'>Login Form</h1>

        <div className='flex flex-col'>
          <label htmlFor="">Email</label>
          <Input type="email" name="email" value= {email} onChange={(e)=>setEmail(e.target.value)} className='border p-2 rounded border-gray focus-within:outline-0' />
        </div>
        <div className='flex flex-col'>


          <label htmlFor="">Password</label>
          <Input type="password" name="password" value= {password} onChange={(e)=>setPassword(e.target.value)} className='border p-2 rounded border-gray focus-within:outline-0' />
        </div>

        <div className='flex flex-col'>
          <button className='bg-teal-700 text-white p-3 font-bold hover:bg-teal-500 cursor-pointer '>Login</button>
        </div>

        <p className='text-sm text-center'> 
          Do not have an account? <NavLink to="/" className="text-teal-700 font-bold">Register here</NavLink>
        </p>
      </form>
    </div>
  )

}