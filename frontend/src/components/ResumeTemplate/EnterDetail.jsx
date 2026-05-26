import React, { useState, useEffect } from 'react';
import {
  User, Briefcase, GraduationCap, Wrench, ChevronLeft, Plus, Trash2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';


export default function EnterDetail({
  resumeData = defaultData,
  handleUpdate = () => { },
  addItem = () => { },
  removeItem = () => { },
  selectedTemplate,
  resumeId
}) {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('personal');
  const user = JSON.parse(localStorage.getItem("user"))

  async function saveResume() {

    const title = prompt("Enter a title for your resume");
    if (!title) {
      toast.error("Title is required to save resume");
      return;
    }

    try {

      const res = await fetch(
        "http://127.0.0.1:8000/api/resumes/save/",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            user: user.user_id,

            title: title,

            template: selectedTemplate,

            personal: resumeData.personal,

            experience: resumeData.experience,

            education: resumeData.education,

            skills: resumeData.skills
          })
        }
      )

      const data = await res.json()

      if (res.ok) {

        toast.success("Resume Saved")

        navigate(`/editor/${selectedTemplate}/${data.id}`)

        console.log(data)

      } else {
        toast.error(data.error)
      }

    } catch (error) {

      console.log(error)

    }
  }

  async function autoSaveResume() {

    if (!resumeId) return

    try {

      const res = await fetch(
        `http://127.0.0.1:8000/api/resumes/update/${resumeId}/`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            template: selectedTemplate,

            personal: resumeData.personal,

            experience: resumeData.experience,

            education: resumeData.education,

            skills: resumeData.skills
          })
        }
      )

      if (res.ok) {
        console.log("Auto Saved")
      }

    } catch (error) {

      console.log(error)

    }
  }

  useEffect(() => {

    if (!resumeId) return

    const timer = setTimeout(() => {

      autoSaveResume()

    }, 2000)

    return () => clearTimeout(timer)

  }, [resumeData])

  function handleImageUpload(e) {

    const file = e.target.files[0]

    if (!file) return

    const reader = new FileReader()

    reader.onloadend = () => {

      handleUpdate(
        "personal",
        "profileImage",
        reader.result
      )

    }

    reader.readAsDataURL(file)
  }


  function handleSocialUpdate(field, value) {

    handleUpdate(
      "personal",
      "socials",
      {
        ...resumeData.personal.socials,
        [field]: value
      }
    )

  }

  return (
    <div className="w-1/3 min-w-[400px] max-w-[500px] bg-white border-r border-slate-200 flex flex-col z-10 shadow-lg h-full">

      {/* Sidebar Header */}
      <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center">
        <button
          onClick={() => { navigate("/templates") }}
          className="flex items-center text-sm text-slate-600 hover:text-slate-900 transition-colors font-medium"
        >
          <ChevronLeft size={16} className="mr-1" /> Back to Templates
        </button>

        <div className="flex items-center gap-3">
          <div className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full uppercase tracking-wider">
            Auto-Saving
          </div>

          {/* ✅ SAVE BUTTON */}
          <button
            onClick={saveResume}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
          >
            Save
          </button>
        </div>
      </div>

      {/* Editor Navigation */}
      <div className="flex border-b border-slate-200 overflow-x-auto hide-scrollbar bg-slate-50 shrink-0">
        {[
          { id: 'personal', icon: User, label: 'Personal' },
          { id: 'experience', icon: Briefcase, label: 'Experience' },
          { id: 'education', icon: GraduationCap, label: 'Education' },
          { id: 'skills', icon: Wrench, label: 'Skills' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={`flex-1 py-4 flex flex-col items-center justify-center gap-1 border-b-2 transition-colors ${activeSection === tab.id
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100'
              }`}
          >
            <tab.icon size={18} />
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Editor Form Area */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50">

        {/* PERSONAL INFO */}
        {activeSection === 'personal' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">
                Profile Picture
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full p-2 border border-slate-300 rounded-md text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">First Name</label>
                <input type="text" value={resumeData.personal.firstName} onChange={e => handleUpdate('personal', 'firstName', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Last Name</label>
                <input type="text" value={resumeData.personal.lastName} onChange={e => handleUpdate('personal', 'lastName', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Professional Title</label>
              <input type="text" value={resumeData.personal.title} onChange={e => handleUpdate('personal', 'title', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                <input type="email" value={resumeData.personal.email} onChange={e => handleUpdate('personal', 'email', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Phone</label>
                <input type="text" value={resumeData.personal.phone} onChange={e => handleUpdate('personal', 'phone', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Location / Address</label>
              <input type="text" value={resumeData.personal.location} onChange={e => handleUpdate('personal', 'location', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Professional Summary</label>
              <textarea rows="4" value={resumeData.personal.summary} onChange={e => handleUpdate('personal', 'summary', e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"></textarea>
            </div>
            <div className="space-y-4">

              <h3 className="text-sm font-bold text-slate-700">
                Social Links
              </h3>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  LinkedIn
                </label>

                <input
                  type="text"
                  value={resumeData.personal.socials?.linkedin || ""}
                  onChange={(e) =>
                    handleSocialUpdate("linkedin", e.target.value)
                  }
                  className="w-full p-2 border border-slate-300 rounded-md text-sm"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  GitHub
                </label>

                <input
                  type="text"
                  value={resumeData.personal.socials?.github || ""}
                  onChange={(e) =>
                    handleSocialUpdate("github", e.target.value)
                  }
                  className="w-full p-2 border border-slate-300 rounded-md text-sm"
                  placeholder="https://github.com/username"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Portfolio
                </label>

                <input
                  type="text"
                  value={resumeData.personal.socials?.portfolio || ""}
                  onChange={(e) =>
                    handleSocialUpdate("portfolio", e.target.value)
                  }
                  className="w-full p-2 border border-slate-300 rounded-md text-sm"
                  placeholder="https://yourportfolio.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  LeetCode
                </label>

                <input
                  type="text"
                  value={resumeData.personal.socials?.leetcode || ""}
                  onChange={(e) =>
                    handleSocialUpdate("leetcode", e.target.value)
                  }
                  className="w-full p-2 border border-slate-300 rounded-md text-sm"
                  placeholder="https://leetcode.com/username"
                />
              </div>

            </div>

          </div>
        )}
        

        {/* EXPERIENCE */}
        {activeSection === 'experience' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {resumeData.experience.map((exp, index) => (
              <div key={exp.id} className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm relative">
                <button onClick={() => removeItem('experience', exp.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
                <h4 className="text-sm font-bold text-slate-800 mb-3 pr-8">Experience #{index + 1}</h4>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Job Title</label>
                      <input type="text" value={exp.role} onChange={e => handleUpdate('experience', 'role', e.target.value, exp.id)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Company</label>
                      <input type="text" value={exp.company} onChange={e => handleUpdate('experience', 'company', e.target.value, exp.id)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Dates (e.g., Jan 2020 - Present)</label>
                    <input type="text" value={exp.date} onChange={e => handleUpdate('experience', 'date', e.target.value, exp.id)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Description</label>
                    <textarea rows="3" value={exp.description} onChange={e => handleUpdate('experience', 'description', e.target.value, exp.id)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"></textarea>
                  </div>
                </div>
              </div>
            ))}
            <button
              onClick={() => addItem('experience', { role: 'New Role', company: 'New Company', date: 'Date', description: 'Description' })}
              className="w-full py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Experience
            </button>
          </div>
        )}

        {/* EDUCATION */}
        {activeSection === 'education' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {resumeData.education.map((edu, index) => (
              <div key={edu.id} className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm relative">
                <button onClick={() => removeItem('education', edu.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
                <h4 className="text-sm font-bold text-slate-800 mb-3 pr-8">Education #{index + 1}</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Degree / Course</label>
                    <input type="text" value={edu.degree} onChange={e => handleUpdate('education', 'degree', e.target.value, edu.id)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">School / University</label>
                    <input type="text" value={edu.school} onChange={e => handleUpdate('education', 'school', e.target.value, edu.id)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Dates</label>
                    <input type="text" value={edu.date} onChange={e => handleUpdate('education', 'date', e.target.value, edu.id)} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                  </div>
                </div>
              </div>
            ))}
            <button
              onClick={() => addItem('education', { degree: 'New Degree', school: 'School Name', date: 'Date' })}
              className="w-full py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Education
            </button>
          </div>
        )}

        {/* SKILLS */}
        {activeSection === 'skills' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Key Skills</label>
              <p className="text-xs text-slate-500 mb-3">Enter your skills separated by commas.</p>
              <textarea
                rows="5"
                value={resumeData.skills.join(', ')}
                onChange={e => handleUpdate('skills', null, e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                placeholder="e.g. JavaScript, React, Project Management, Public Speaking..."
              ></textarea>

              <div className="mt-4 flex flex-wrap gap-2">
                {resumeData.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full border border-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}