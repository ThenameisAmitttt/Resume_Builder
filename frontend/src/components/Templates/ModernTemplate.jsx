import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ModernTemplate({ data }) {
  return (
    <div className="flex w-full min-h-[1122px] bg-white text-gray-800 text-left print:min-h-screen">
      {/* Left Sidebar */}
      <div
        className="w-1/3 text-white p-8"
        style={{
          backgroundColor: "#1e293b",
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact"
        }}
      >

        <div className="mb-8">
          {data.personal.profileImage && (
            <div className="mb-6 flex justify-center">
              <img
                src={data.personal.profileImage}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-400"
              />
            </div>
          )}
          <h1 className="text-3xl font-bold uppercase tracking-wider mb-2 leading-tight">
            {data.personal.firstName}
            <br />
            <span className="text-blue-400">
              {data.personal.lastName}
            </span>
          </h1>

          <p className="text-slate-300 font-medium tracking-widest uppercase text-sm mt-2">
            {data.personal.title}
          </p>
        </div>

        {/* Contact */}
        <div className="mb-8 space-y-3 text-sm">

          <h3 className="text-lg font-semibold border-b border-slate-600 pb-2 mb-4">
            Contact
          </h3>

          {data.personal.email && (
            <div className="flex items-center gap-2 break-all">
              <Mail size={14} />
              {data.personal.email}
            </div>
          )}

          {data.personal.phone && (
            <div className="flex items-center gap-2">
              <Phone size={14} />
              {data.personal.phone}
            </div>
          )}

          {data.personal.location && (
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              {data.personal.location}
            </div>
          )}

        </div>

        <div className="mt-6 space-y-2 text-sm">

          {data.personal.socials?.linkedin && (
            <div className="flex items-center gap-2">

              <div className="w-4 h-4 rounded-full bg-white text-slate-800 flex items-center justify-center text-[10px] font-bold">
                <img
        src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
        alt="LinkedIn"
        className="w-4 h-4"
      />
              </div>

              <span className="break-all">
                {data.personal.socials.linkedin}
              </span>

            </div>
          )}

          {data.personal.socials?.github && (
            <div className="flex items-center gap-2">

              <div className="w-4 h-4 rounded-full bg-white text-slate-800 flex items-center justify-center text-[10px] font-bold">
                <img
        src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
        alt="GitHub"
        className="w-4 h-4"
      />
              </div>

              <span className="break-all">
                {data.personal.socials.github}
              </span>

            </div>
          )}

          {data.personal.socials?.portfolio && (
            <div className="flex items-center gap-2">
<img
        src="https://cdn-icons-png.flaticon.com/512/1006/1006771.png"
        alt="Portfolio"
        className="w-4 h-4"
      />
              <div className="w-4 h-4 rounded-full bg-white text-slate-800 flex items-center justify-center text-[10px] font-bold">
                
              </div>

              <span className="break-all">
                {data.personal.socials.portfolio}
              </span>

            </div>
          )}
          {data.personal.socials?.leetcode && (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-400 text-slate-900 flex items-center justify-center text-[9px] font-bold">
                <img
        src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
        alt="LeetCode"
        className="w-4 h-4 object-contain"
      />
              </div>

              <span className="break-all">
                {data.personal.socials.leetcode}
              </span>

            </div>
          )}

        </div>


        {/* Skills */}
        <div>

          <h3 className="text-lg font-semibold border-b border-slate-600 pb-2 mb-4">
            Skills
          </h3>

          <ul className="space-y-2 text-sm text-slate-300">

            {data.skills?.map((skill, index) => (
              <li key={index} className="flex items-center gap-2">

                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>

                {skill}

              </li>
            ))}

          </ul>

        </div>

      </div>

      {/* Right Section */}
      <div className="w-2/3 p-8 bg-white">

        {/* Summary */}
        {data.personal.summary && (
          <div className="mb-8">

            <h3 className="text-xl font-bold text-slate-800 border-b-2 border-slate-200 pb-2 mb-4">
              Profile
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
              {data.personal.summary}
            </p>

          </div>
        )}

        {/* Experience */}
        {data.experience?.length > 0 && (
          <div className="mb-8">

            <h3 className="text-xl font-bold text-slate-800 border-b-2 border-slate-200 pb-2 mb-4">
              Experience
            </h3>

            <div className="space-y-6">

              {data.experience.map((exp) => (
                <div key={exp.id}>

                  <div className="flex justify-between items-baseline mb-1">

                    <h4 className="font-semibold text-gray-800">
                      {exp.role}
                    </h4>

                    <span className="text-xs text-blue-600 font-medium">
                      {exp.date}
                    </span>

                  </div>

                  <p className="text-sm font-medium text-gray-500 mb-2">
                    {exp.company}
                  </p>

                  <p className="text-sm text-gray-600 whitespace-pre-wrap">
                    {exp.description}
                  </p>

                </div>
              ))}

            </div>

          </div>
        )}

        {/* Education */}
        {data.education?.length > 0 && (
          <div>

            <h3 className="text-xl font-bold text-slate-800 border-b-2 border-slate-200 pb-2 mb-4">
              Education
            </h3>

            <div className="space-y-4">

              {data.education.map((edu) => (
                <div key={edu.id}>

                  <div className="flex justify-between items-baseline mb-1">

                    <h4 className="font-semibold text-gray-800">
                      {edu.degree}
                    </h4>

                    <span className="text-xs text-blue-600 font-medium">
                      {edu.date}
                    </span>

                  </div>

                  <p className="text-sm text-gray-600">
                    {edu.school}
                  </p>

                </div>
              ))}

            </div>

          </div>
        )}

      </div>

    </div>
  )
}