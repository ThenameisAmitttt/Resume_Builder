import React from 'react'
import ModernTemplate from '../templates/ModernTemplate'
import ClassicTemplate from '../templates/ClassicTemplate'
import CreativeTemplate from "../templates/CreativeTemplate";
import ATSMinimalTemplate from "../templates/ATSMinimalTemplate";
import { Download, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Preview() {

  const navigate = useNavigate()

  const resume = JSON.parse(
    localStorage.getItem("selectedResume")
  )

  if (!resume) {
    return (
      <div className='p-10 text-red-600 text-xl'>
        No Resume Found
      </div>
    )
  }

  const templates = {
    modern: ModernTemplate,
    classic: ClassicTemplate,
    creative: CreativeTemplate,
    atsminimal: ATSMinimalTemplate
  }

  const SelectedTemplate =
    templates[resume.template] || ModernTemplate

  return (

    <div className="min-h-screen bg-slate-300/50 p-6 flex flex-col items-center">

      {/* PRINT FIX */}
      <style>{`
        @media print {

          body * {
            visibility: hidden;
          }

          #resume-preview,
          #resume-preview * {
            visibility: visible;
          }

          #resume-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            min-height: 100vh;
            margin: 0;
            padding: 0;
          }

          @page {
            size: A4;
            margin: 0;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      {/* TOP BAR */}
      <div className='w-full max-w-[850px] flex justify-between items-center mb-6 print:hidden'>

  <button
    onClick={() => navigate('/resumes')}
    className='flex items-center gap-2 bg-white border px-4 py-2 rounded-lg hover:bg-gray-100'
  >
    <ArrowLeft size={18} />
    Back
  </button>

  <h1 className='text-2xl font-bold'>
    Resume Preview
  </h1>

  <button
    onClick={() => window.print()}
    className='flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg'
  >
    <Download size={18} />
    Download PDF
  </button>

</div>
    
      {/* RESUME */}
      <div
        id="resume-preview"
        className='bg-white shadow-2xl w-full max-w-[850px] h-[1122px] overflow-hidden flex'
      >

        <SelectedTemplate data={resume} />

      </div>

    </div>
  )
}