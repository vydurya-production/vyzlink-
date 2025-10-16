import React, { useState } from "react";
import { Pencil, X } from "lucide-react";

export default function EducationSection() {
  const [education, setEducation] = useState([
    {
      degree: "B.Tech/B.E. Computers",
      major: "Full Time",
      university: "College Of Engineering Adoor",
      graduation_year: 2024,
    },
    {
      degree: "Class XII",
      major: "",
      university: "Kerala",
      graduation_year: 2020,
    },
    {
      degree: "Class X",
      major: "",
      university: "Kerala",
      graduation_year: 2018,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    degree: "",
    major: "",
    university: "",
    graduation_year: "",
  });

  // Open modal for add/edit
  const handleOpenModal = (index = null) => {
    if (index !== null) {
      setFormData(education[index]);
      setEditIndex(index);
    } else {
      setFormData({ degree: "", major: "", university: "", graduation_year: "" });
      setEditIndex(null);
    }
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Save entry
  const handleSave = () => {
    if (editIndex !== null) {
      const updated = [...education];
      updated[editIndex] = formData;
      setEducation(updated);
    } else {
      setEducation([...education, formData]);
    }
    setShowModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Education</h2>
        <button
          onClick={() => handleOpenModal()}
          className="text-blue-600 font-medium hover:underline"
        >
          Add education
        </button>
      </div>

      {/* Education List */}
      {education.map((edu, index) => (
        <div key={index} className="mb-3">
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            {edu.degree}
            <button
              onClick={() => handleOpenModal(index)}
              className="text-gray-500 hover:text-gray-700"
            >
              <Pencil className="w-4 h-4" />
            </button>
          </h3>
          <p className="text-gray-600">{edu.university}</p>
          <p className="text-gray-500 text-sm">
            {edu.graduation_year} {edu.major && `| ${edu.major}`}
          </p>
        </div>
      ))}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black bg-opacity-30 z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-semibold mb-4">
              {editIndex !== null ? "Edit Education" : "Add Education"}
            </h3>

            {/* Form Fields */}
            <div className="space-y-3">
              <input
                type="text"
                name="degree"
                placeholder="Degree"
                value={formData.degree}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full"
              />
              <input
                type="text"
                name="major"
                placeholder="Major / Type (e.g. Full Time)"
                value={formData.major}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full"
              />
              <input
                type="text"
                name="university"
                placeholder="University"
                value={formData.university}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full"
              />
              <input
                type="number"
                name="graduation_year"
                placeholder="Graduation Year"
                value={formData.graduation_year}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full"
              />
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
