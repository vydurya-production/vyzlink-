import React, { useState } from "react";
import { Pencil, X } from "lucide-react";

export default function WorkExperienceSection() {
  const [experiences, setExperiences] = useState([
    {
      job_title: "Software Developer Intern",
      company: "ABC Tech",
      start_date: "2023-06-01",
      end_date: "2023-12-01",
      responsibilities: "Worked on developing MERN stack applications.",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    job_title: "",
    company: "",
    start_date: "",
    end_date: "",
    responsibilities: "",
  });

  // Open modal for add/edit
  const handleOpenModal = (index = null) => {
    if (index !== null) {
      setFormData(experiences[index]);
      setEditIndex(index);
    } else {
      setFormData({
        job_title: "",
        company: "",
        start_date: "",
        end_date: "",
        responsibilities: "",
      });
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
      const updated = [...experiences];
      updated[editIndex] = formData;
      setExperiences(updated);
    } else {
      setExperiences([...experiences, formData]);
    }
    setShowModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto bg-white p-6 rounded-lg shadow mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Work Experience</h2>
        <button
          onClick={() => handleOpenModal()}
          className="text-blue-600 font-medium hover:underline"
        >
          Add experience
        </button>
      </div>

      {/* Experience List */}
      {experiences.map((exp, index) => (
        <div key={index} className="mb-4">
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            {exp.job_title} @ {exp.company}
            <button
              onClick={() => handleOpenModal(index)}
              className="text-gray-500 hover:text-gray-700"
            >
              <Pencil className="w-4 h-4" />
            </button>
          </h3>
          <p className="text-gray-600 text-sm">
            {new Date(exp.start_date).toLocaleDateString()} -{" "}
            {exp.end_date ? new Date(exp.end_date).toLocaleDateString() : "Present"}
          </p>
          <p className="text-gray-500">{exp.responsibilities}</p>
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
              {editIndex !== null ? "Edit Experience" : "Add Experience"}
            </h3>

            {/* Form Fields */}
            <div className="space-y-3">
              <input
                type="text"
                name="job_title"
                placeholder="Job Title"
                value={formData.job_title}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full"
              />
              <input
                type="text"
                name="company"
                placeholder="Company"
                value={formData.company}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full"
              />
              <label className="block text-sm text-gray-600">Start Date</label>
              <input
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full"
              />
              <label className="block text-sm text-gray-600">End Date</label>
              <input
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full"
              />
              <textarea
                name="responsibilities"
                placeholder="Responsibilities"
                value={formData.responsibilities}
                onChange={handleChange}
                className="border p-2 rounded-lg w-full h-24"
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
