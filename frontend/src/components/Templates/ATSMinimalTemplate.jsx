import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ATSMinimalTemplate({ data }) {
  return (
    <div className="w-full min-h-[1122px] bg-white text-black px-12 py-10 font-sans">

      {/* HEADER */}
      <div className="border-b-2 border-black pb-5">

        <h1 className="text-4xl font-bold uppercase tracking-wide">
          {data.personal.firstName} {data.personal.lastName}
        </h1>

        <p className="text-lg mt-2">
          {data.personal.title}
        </p>

        <div className="flex flex-wrap gap-5 mt-4 text-sm">

          {data.personal.email && (
            <div className="flex items-center gap-1">
              <Mail size={14} />
              {data.personal.email}
            </div>
          )}

          {data.personal.phone && (
            <div className="flex items-center gap-1">
              <Phone size={14} />
              {data.personal.phone}
            </div>
          )}

          {data.personal.location && (
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              {data.personal.location}
            </div>
          )}

        </div>

        {/* SOCIAL LINKS */}
        <div className="mt-3 text-sm space-y-1">

          {data.personal.socials?.linkedin && (
            <p>
              <span className="font-semibold">LinkedIn:</span>{" "}
              {data.personal.socials.linkedin}
            </p>
          )}

          {data.personal.socials?.github && (
            <p>
              <span className="font-semibold">GitHub:</span>{" "}
              {data.personal.socials.github}
            </p>
          )}

          {data.personal.socials?.portfolio && (
            <p>
              <span className="font-semibold">Portfolio:</span>{" "}
              {data.personal.socials.portfolio}
            </p>
          )}

          {data.personal.socials?.leetcode && (
            <p>
              <span className="font-semibold">LeetCode:</span>{" "}
              {data.personal.socials.leetcode}
            </p>
          )}

        </div>

      </div>

      {/* SUMMARY */}
      {data.personal.summary && (
        <div className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b border-black pb-1 mb-3">
            Professional Summary
          </h2>

          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {data.personal.summary}
          </p>

        </div>
      )}

      {/* SKILLS */}
      {data.skills?.length > 0 && (
        <div className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b border-black pb-1 mb-3">
            Skills
          </h2>

          <div className="flex flex-wrap gap-2">

            {data.skills.map((skill, index) => (
              <span
                key={index}
                className="text-sm border border-black px-3 py-1"
              >
                {skill}
              </span>
            ))}

          </div>

        </div>
      )}

      {/* EXPERIENCE */}
      {data.experience?.length > 0 && (
        <div className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b border-black pb-1 mb-5">
            Experience
          </h2>

          <div className="space-y-6">

            {data.experience.map((exp) => (
              <div key={exp.id}>

                <div className="flex justify-between items-start">

                  <div>
                    <h3 className="font-bold text-lg">
                      {exp.role}
                    </h3>

                    <p className="font-medium">
                      {exp.company}
                    </p>
                  </div>

                  <span className="text-sm">
                    {exp.date}
                  </span>

                </div>

                <p className="mt-2 text-sm whitespace-pre-wrap leading-relaxed">
                  {exp.description}
                </p>

              </div>
            ))}

          </div>

        </div>
      )}

      {/* EDUCATION */}
      {data.education?.length > 0 && (
        <div className="mt-8">

          <h2 className="text-xl font-bold uppercase border-b border-black pb-1 mb-5">
            Education
          </h2>

          <div className="space-y-5">

            {data.education.map((edu) => (
              <div key={edu.id}>

                <div className="flex justify-between items-start">

                  <div>
                    <h3 className="font-bold text-lg">
                      {edu.degree}
                    </h3>

                    <p>
                      {edu.school}
                    </p>
                  </div>

                  <span className="text-sm">
                    {edu.date}
                  </span>

                </div>

              </div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}