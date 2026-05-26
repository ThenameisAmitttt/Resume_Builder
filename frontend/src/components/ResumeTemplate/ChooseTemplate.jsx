import React from "react";
import { useNavigate } from "react-router-dom";

const ChooseTemplate = ({ setSelectedTemplate, setView }) => {
  const templates = [
    {
      id: "modern",
      name: "Modern Template",
      description: "Clean two-column modern design",
      color: "bg-blue-500",
    },
    {
      id: "classic",
      name: "Classic Template",
      description: "Traditional professional layout",
      color: "bg-gray-700",
    },
    {
      id: "creative",
      name: "Creative Template",
      description: "Unique and artistic design",
      color: "bg-purple-500",
    },
    {
      id: "atsminimal",
      name: "ATS Minimal Template",
      description: "Simple, ATS-friendly format",
      color: "bg-green-500",
    }
  ];

  const navigate = useNavigate();
  const handleSelect = (id) => {
    localStorage.removeItem("editResume")
    navigate(`/editor/${id}`);  // 🚀 THIS is the connection
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-10">
        Choose Template
      </h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            className="bg-white rounded-xl shadow-md border hover:shadow-xl transition"
          >
            {/* Preview Box */}
            <div
              className={`h-40 ${tpl.color} flex items-center justify-center`}
            >
              <span className="text-white text-lg font-semibold">
                {tpl.name}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-gray-600 mb-4">{tpl.description}</p>

              {/* BUTTON (IMPORTANT PART) */}
              <button
                onClick={() => handleSelect(tpl.id)}
                className="w-full py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition cursor-pointer"
              >
                Use This Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseTemplate;