import React, { useState , useEffect } from "react";
import EnterDetail from "./EnterDetail";
import { useParams } from "react-router-dom";
import LivePreview from "./LivePreview";

export const defaultData = {
    personal: {
        firstName: 'Amit',
        lastName: 'Thakur',
        title: 'Software Developer',
        email: 'amit.thakur@example.com',
        phone: '(+91) 1112223333',
        location: 'NOIDA,UTTAR PRADESH',
        summary:
        'Creative and detail-oriented Software Developer with ready to adapt nature',
        profileImage: "",
        socials: {
          Linkedin:"",
          Github:"",
          leetcode:"",
          portfolio:""
        }
    },
    
    experience: [
        {
            id: 1,
            role: 'Lead UX Designer',
            company: 'XYZ company',
            date: 'Jan 2021 - Present',
            description:
            'Led a team of 4 designers to overhaul the core SaaS product.'
        }
    ],
    
    education: [
        {
            id: 1,
            degree: 'Bachelor of Technology',
            school: 'Maharishi University',
            date: '2023 - 2027'
        }
    ],
    
    skills: ['React', 'Django', 'MySQL']
};


export default function Editor() {

  
  const [resumeData, setResumeData] = useState(defaultData);
  const addItem = (section, newItem) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [
        ...prev[section],
        { id: Date.now(), ...newItem }
      ]
    }));
  };

  const removeItem = (section, id) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };
  const { templateId , resumeId } = useParams();
  
  console.log(templateId, resumeId)
  
  
  useEffect(() => {

  // FIRST: check localStorage edit resume
  const savedResume = JSON.parse(
    localStorage.getItem("editResume")
  )

  if(savedResume){

    setResumeData({
      personal: savedResume.personal,
      experience: savedResume.experience,
      education: savedResume.education,
      skills: savedResume.skills
    })

  }

  // SECOND: fetch latest data from backend
  if(resumeId){

    fetch(`http://127.0.0.1:8000/api/resumes/${resumeId}/`)
      .then(res => res.json())
      .then(data => {

        setResumeData({
          personal: data.personal,
          experience: data.experience,
          education: data.education,
          skills: data.skills
        })

      })
      .catch(err => console.log(err))

  }

}, [resumeId])

  // 🔥 THIS IS THE KEY FUNCTION
  const handleUpdate = (section, field, value, id = null) => {
    setResumeData(prev => {
      const newData = { ...prev };

      if (id !== null) {
        const index = newData[section].findIndex(i => i.id === id);
        newData[section][index] = {
          ...newData[section][index],
          [field]: value
        };
      } else if (section === "skills") {
        newData.skills = value.split(",").map(s => s.trim());
      }
      else if(field === "socials"){
          newData[section] = {
          ...newData[section],
          socials: value
      };
      }

      else {
        newData[section] = {
          ...newData[section],
          [field]: value
        };
      }

      return newData;
    });
  };

  return (
    <div className="flex h-screen">

      {/* LEFT SIDE */}
      <EnterDetail
        resumeData={resumeData}
        handleUpdate={handleUpdate}
        addItem={addItem}
        removeItem={removeItem}
        selectedTemplate={templateId}
        resumeId={resumeId}
      />

      {/* RIGHT SIDE */}
      <LivePreview resumeData={resumeData} selectedTemplate={templateId} />

    </div>
  );
}