import React from 'react'

export default function ClassicTemplate({ data }) {
  return (

    <div className="min-h-full w-full bg-white text-gray-900 p-10 font-serif text-left">

      {/* Header */}
      <div className="flex justify-between items-center mb-8 border-b-2 border-gray-800 pb-6">

  {/* LEFT SIDE */}
  <div>

    <h1 className="text-4xl font-bold mb-2">
      {data.personal.firstName} {data.personal.lastName}
    </h1>

    <p className="text-lg italic text-gray-600 mb-3">
      {data.personal.title}
    </p>

    {/* MAIN CONTACT */}
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600">

      {data.personal.email && (
        <span>{data.personal.email}</span>
      )}

      {data.personal.email && data.personal.phone && (
        <span>•</span>
      )}

      {data.personal.phone && (
        <span>{data.personal.phone}</span>
      )}

      {(data.personal.email || data.personal.phone) &&
        data.personal.location && <span>•</span>
      }

      {data.personal.location && (
        <span>{data.personal.location}</span>
      )}

    </div>

    {/* SOCIAL LINKS */}
<div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-700">

  {data.personal.socials?.linkedin && (
    <a
      href={data.personal.socials.linkedin}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 hover:underline"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
        alt="LinkedIn"
        className="w-4 h-4"
      />

      <span>{data.personal.socials.linkedin}</span>
    </a>
  )}

  {data.personal.socials?.github && (
    <a
      href={data.personal.socials.github}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 hover:underline"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
        alt="GitHub"
        className="w-4 h-4"
      />

      <span>{data.personal.socials.github}</span>
    </a>
  )}

  {data.personal.socials?.portfolio && (
    <a
      href={data.personal.socials.portfolio}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 hover:underline"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/1006/1006771.png"
        alt="Portfolio"
        className="w-4 h-4"
      />

      <span>{data.personal.socials.portfolio}</span>
    </a>
  )}

  {data.personal.socials?.leetcode && (
    <a
      href={data.personal.socials.leetcode}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 hover:underline"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
        alt="LeetCode"
        className="w-4 h-4 object-contain"
      />

      <span>{data.personal.socials.leetcode}</span>
    </a>
  )}

</div>
</div>


  {/* RIGHT SIDE IMAGE */}
  {data.personal.profileImage && (
    <img
      src={data.personal.profileImage}
      alt="Profile"
      className="w-28 h-28 rounded-full object-cover border-4 border-gray-400"
    />
  )}

</div>
      {/* Summary */}
      {data.personal.summary && (
        <div className="mb-6">

          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {data.personal.summary}
          </p>

        </div>
      )}

      {/* Experience */}
      {data.experience?.length > 0 && (
        <div className="mb-6">

          <h3 className="text-lg font-bold uppercase tracking-wider border-b border-gray-400 mb-4 pb-1">
            Professional Experience
          </h3>

          <div className="space-y-5">

            {data.experience.map((exp) => (
              <div key={exp.id}>

                <div className="flex justify-between items-baseline">

                  <h4 className="font-bold">
                    {exp.role}
                  </h4>

                  <span className="text-sm italic shrink-0 ml-4">
                    {exp.date}
                  </span>

                </div>

                <p className="text-sm font-semibold text-gray-700 mb-1">
                  {exp.company}
                </p>

                <p className="text-sm whitespace-pre-wrap">
                  {exp.description}
                </p>

              </div>
            ))}

          </div>

        </div>
      )}

      {/* Education */}
      {data.education?.length > 0 && (
        <div className="mb-6">

          <h3 className="text-lg font-bold uppercase tracking-wider border-b border-gray-400 mb-4 pb-1">
            Education
          </h3>

          <div className="space-y-4">

            {data.education.map((edu) => (
              <div key={edu.id}>

                <div className="flex justify-between items-baseline">

                  <h4 className="font-bold">
                    {edu.degree}
                  </h4>

                  <span className="text-sm italic shrink-0 ml-4">
                    {edu.date}
                  </span>

                </div>

                <p className="text-sm">
                  {edu.school}
                </p>

              </div>
            ))}

          </div>

        </div>
      )}

      {/* Skills */}
      {data.skills?.length > 0 && (
        <div>

          <h3 className="text-lg font-bold uppercase tracking-wider border-b border-gray-400 mb-4 pb-1">
            Skills
          </h3>

          <p className="text-sm leading-relaxed">
            {data.skills.join(' • ')}
          </p>

        </div>
      )}

    </div>
  )
}