
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Toaster } from 'react-hot-toast'
import Register from './components/auth/Register'
import Login from './components/auth/Login'
import Template from './components/mainpage/Template'
import MyResumes from './components/mainpage/MyResumes'
import { useState } from 'react'
import ChooseTemplate from './components/ResumeTemplate/ChooseTemplate'
import Editor from './components/ResumeTemplate/Editor'
import Dashboard from './components/mainpage/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import Preview from './components/ResumeTemplate/Preview'




function App() {


  return (
    <>
     <BrowserRouter>
     <Toaster/>
     <Routes>
      <Route path='/' element={<Register/>} />  
      <Route path='/login' element={<Login/>} />  
      <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
      <Route path='/templates' element={<ProtectedRoute><Template/></ProtectedRoute>} />
      <Route path='/resumes' element={<ProtectedRoute><MyResumes/></ProtectedRoute>} />
      <Route path='/editor/:templateId/:resumeId?' element={<ProtectedRoute><Editor/></ProtectedRoute>} />
      <Route path='/preview' element={<ProtectedRoute><Preview/></ProtectedRoute>} />

     </Routes>
     </BrowserRouter>
        
    </>
  )
}

export default App
