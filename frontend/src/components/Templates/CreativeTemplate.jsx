import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function CreativeTemplate({ data }) {
  return (
    <div className="w-full min-h-[1122px] bg-[#f8fafc] text-gray-800 flex flex-col print:min-h-screen">

      {/* HEADER */}
      <div
        className="px-10 py-8 text-white"
        style={{
          background:
            "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact"
        }}
      >
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-6">

            {data.personal.profileImage && (
              <img
                src={data.personal.profileImage}
                alt="Profile"
                className="w-28 h-28 rounded-full border-4 border-white object-cover shadow-lg"
              />
            )}

            <div>
              <h1 className="text-5xl font-black tracking-wide">
                {data.personal.firstName}{" "}
                {data.personal.lastName}
              </h1>

              <p className="mt-2 text-lg font-medium text-blue-100">
                {data.personal.title}
              </p>
            </div>

          </div>

        </div>

        {/* CONTACT */}
        <div className="mt-6 flex flex-wrap gap-6 text-sm">

          {data.personal.email && (
            <div className="flex items-center gap-2">
              <Mail size={16} />
              {data.personal.email}
            </div>
          )}

          {data.personal.phone && (
            <div className="flex items-center gap-2">
              <Phone size={16} />
              {data.personal.phone}
            </div>
          )}

          {data.personal.location && (
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              {data.personal.location}
            </div>
          )}

        </div>
      </div>

      {/* MAIN */}
      <div className="grid grid-cols-3 gap-8 p-10 flex-1">

        {/* LEFT SIDE */}
        <div className="col-span-1 space-y-8">

          {/* SKILLS */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">

            <h2 className="text-xl font-bold mb-5 text-blue-700">
              Skills
            </h2>

            <div className="flex flex-wrap gap-2">

              {data.skills?.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>

          {/* SOCIAL LINKS */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">

            <h2 className="text-xl font-bold mb-5 text-purple-700">
              Social Links
            </h2>

            <div className="space-y-4 text-sm">

              {data.personal.socials?.linkedin && (
                <div>
                  <p className="font-semibold text-gray-700">
                    LinkedIn
                  </p>

                  <p className="break-all text-gray-600">
                    {data.personal.socials.linkedin}
                  </p>
                </div>
              )}

              {data.personal.socials?.github && (
                <div>
                  <p className="font-semibold text-gray-700">
                    GitHub
                  </p>

                  <p className="break-all text-gray-600">
                    {data.personal.socials.github}
                  </p>
                </div>
              )}

              {data.personal.socials?.portfolio && (
                <div>
                  <p className="font-semibold text-gray-700">
                    Portfolio
                  </p>

                  <p className="break-all text-gray-600">
                    {data.personal.socials.portfolio}
                  </p>
                </div>
              )}

              {data.personal.socials?.leetcode && (
                <div>
                  <p className="font-semibold text-gray-700">
                    LeetCode
                  </p>

                  <p className="break-all text-gray-600">
                    {data.personal.socials.leetcode}
                  </p>
                </div>
              )}

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-2 space-y-8">

          {/* PROFILE */}
          {data.personal.summary && (
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200">

              <h2 className="text-2xl font-bold mb-4 text-slate-800">
                Profile
              </h2>

              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                {data.personal.summary}
              </p>

            </div>
          )}

          {/* EXPERIENCE */}
          {data.experience?.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200">

              <h2 className="text-2xl font-bold mb-6 text-slate-800">
                Experience
              </h2>

              <div className="space-y-6">

                {data.experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="border-l-4 border-blue-500 pl-5"
                  >

                    <div className="flex justify-between items-start">

                      <div>
                        <h3 className="font-bold text-lg text-gray-800">
                          {exp.role}
                        </h3>

                        <p className="text-blue-600 font-medium">
                          {exp.company}
                        </p>
                      </div>

                      <span className="text-sm text-gray-500">
                        {exp.date}
                      </span>

                    </div>

                    <p className="mt-3 text-gray-600 whitespace-pre-wrap">
                      {exp.description}
                    </p>

                  </div>
                ))}

              </div>

            </div>
          )}

          {/* EDUCATION */}
          {data.education?.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200">

              <h2 className="text-2xl font-bold mb-6 text-slate-800">
                Education
              </h2>

              <div className="space-y-5">

                {data.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-l-4 border-purple-500 pl-5"
                  >

                    <div className="flex justify-between items-start">

                      <div>
                        <h3 className="font-bold text-lg text-gray-800">
                          {edu.degree}
                        </h3>

                        <p className="text-purple-600 font-medium">
                          {edu.school}
                        </p>
                      </div>

                      <span className="text-sm text-gray-500">
                        {edu.date}
                      </span>

                    </div>

                  </div>
                ))}

              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}