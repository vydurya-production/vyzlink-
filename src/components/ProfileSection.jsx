import React, { useState } from "react";
import { Pencil } from "lucide-react";

const ProfileSection = ({ title, content, onEdit }) => (
  <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4">
    <div className="flex justify-between items-center mb-3">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <button
        onClick={onEdit}
        className="text-blue-500 hover:text-blue-700 transition"
      >
        <Pencil size={18} />
      </button>
    </div>
    {content}
  </div>
);

const EditModal = ({ title, children, onClose, onSave }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg">
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      {children}
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg border hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          onClick={onSave}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Save
        </button>
      </div>
    </div>
  </div>
);

export default function JobSeekerProfile() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  // Sample job seeker data (would normally come from API)
  const [jobSeeker, setJobSeeker] = useState({
    name: "Althaf A",
    email: "althaf@example.com",
    phone: "+91 9876543210",
    address: "Kerala, India",
    linkedIn: "https://linkedin.com/in/althaf",
    education: [
      { degree: "B.Tech", major: "CSE", university: "COE Adoor", graduation_year: 2024 }
    ],
    work_experience: [
      { job_title: "Intern", company: "ABC Tech", start_date: "2024-01-01", end_date: "2024-05-01", responsibilities: "Worked on MERN stack apps" }
    ],
    skills_and_qualifications: ["React", "Node.js", "MongoDB", "Machine Learning"],
    attachments: { resume: "Althaf_A_Resume.pdf" },
  });

  const openModal = (section) => {
    setActiveSection(section);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const saveChanges = () => {
    // TODO: handle API save
    closeModal();
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Profile</h1>

      {/* Section 1: Personal Info */}
      <ProfileSection
        title="Personal Information"
        onEdit={() => openModal("personal")}
        content={
          <div className="space-y-2 text-gray-700">
            <p><strong>Name:</strong> {jobSeeker.name}</p>
            <p><strong>Email:</strong> {jobSeeker.email}</p>
            <p><strong>Phone:</strong> {jobSeeker.phone}</p>
            <p><strong>Address:</strong> {jobSeeker.address}</p>
            <p><strong>LinkedIn:</strong> <a href={jobSeeker.linkedIn} className="text-blue-600">{jobSeeker.linkedIn}</a></p>
          </div>
        }
      />

      {/* Section 2: Education */}
      <ProfileSection
        title="Education"
        onEdit={() => openModal("education")}
        content={
          jobSeeker.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <p><strong>{edu.degree}</strong> in {edu.major}</p>
              <p>{edu.university}, {edu.graduation_year}</p>
            </div>
          ))
        }
      />

      {/* Section 3: Work Experience */}
      <ProfileSection
        title="Work Experience"
        onEdit={() => openModal("work_experience")}
        content={
          jobSeeker.work_experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <p><strong>{exp.job_title}</strong> at {exp.company}</p>
              <p>{exp.start_date} - {exp.end_date}</p>
              <p>{exp.responsibilities}</p>
            </div>
          ))
        }
      />

      {/* Section 4: Skills */}
      <ProfileSection
        title="Skills & Qualifications"
        onEdit={() => openModal("skills")}
        content={
          <div className="flex flex-wrap gap-2">
            {jobSeeker.skills_and_qualifications.map((skill, i) => (
              <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        }
      />

      {/* Section 5: Attachments */}
      <ProfileSection
        title="Attachments"
        onEdit={() => openModal("attachments")}
        content={
          <div>
            <p><strong>Resume:</strong> {jobSeeker.attachments.resume}</p>
          </div>
        }
      />

      {/* Edit Modal */}
      {isModalOpen && (
        <EditModal
          title={`Edit ${activeSection}`}
          onClose={closeModal}
          onSave={saveChanges}
        >
          {/* For now just a placeholder — we can make forms for each section separately */}
          <textarea
            className="w-full border rounded-lg p-3"
            rows={5}
            placeholder={`Edit ${activeSection} details...`}
          />
        </EditModal>
      )}
    </div>
  );
}
