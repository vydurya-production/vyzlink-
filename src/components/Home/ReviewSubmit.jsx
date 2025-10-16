import React, { useState } from "react";
import useJobSeekerStore from "../../stores/useJobSeekerStore";

const ReviewSubmit = ({ form, onPrev, validate }) => {
  const [submitting, setSubmitting] = useState(false);
  const { createProfile } = useJobSeekerStore();

  const onSubmit = async () => {
    try {
      const approve = validate();
      if (!approve) {
        return alert("You need to fill required fields");
      }
      setSubmitting(true);
      await createProfile(form);
    } catch (error) {
      setSubmitting(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow flex-1">
      {/* Header */}
      <h2 className="text-2xl font-semibold">Find Your Next Job</h2>
      <p className="text-gray-600">Complete the 7 steps to apply for a job.</p>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Review & Submit</span>
          <span>100%</span>
        </div>
        <div className="w-full h-1 bg-gray-200 rounded">
          <div
            className="h-1 bg-purple-500 rounded"
            style={{ width: "100%" }}
          ></div>
        </div>
      </div>

      {/* Review Sections */}
      <div className="mt-6 space-y-6">
        {/* Personal Info */}
        <div className="border p-4 rounded bg-white">
          <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
          <div className=" grid grid-cols-1 md:grid-cols-2 gap-2">
            <p>
            <strong>Name:</strong>{" "}
            {[form.first_name, form.middle_name, form.last_name]
              .filter(Boolean)
              .join(" ")}
            </p>
            <p><strong>Email:</strong> {form.email}</p>
            <p><strong>Phone:</strong> {form.phone}</p>
            <p><strong>Alternate Phone:</strong> {form.alternate_phone || "N/A"}</p>
            <p><strong>Address:</strong> {form.address}</p>
            <p><strong>Pincode:</strong> {form.pincode}</p>
            <p><strong>City:</strong> {form.city}</p>
            <p><strong>District:</strong> {form.district}</p>
            <p><strong>State:</strong> {form.state}</p>
            <p><strong>Aadhar No:</strong> {form.adhar_no}</p>
            <p><strong>PAN No:</strong> {form.pancard_no}</p>
            <p><strong>LinkedIn/Social media:</strong> {form.linkedIn}</p>
          </div>
          
        </div>

        {/* Education */}
        <div className="border p-4 rounded bg-white">
          <h3 className="text-lg font-semibold mb-2">Education</h3>
          <p><strong>Highest Education</strong> {form.highest_education}</p>
          {form.education.map((edu, i) => (
            <div key={i} className="mb-2 grid grid-cols-1 md:grid-cols-2 gap-2">
              <p><strong>Degree:</strong> {edu.degree}</p>
              <p><strong>Major:</strong> {edu.major}</p>
              <p><strong>University:</strong> {edu.university}</p>
              <p><strong>Graduation Year:</strong> {edu.graduation_year}</p>
            </div>
          ))}
        </div>

        {/* Work Experience */}
        <div className="border p-4 rounded bg-white">
          <h3 className="text-lg font-semibold mb-2">Work Experience</h3>
          <p><strong>Experience Status</strong> {form.experience}</p>
          {form.experience !== "Fresher" &&
            form.work_experience.map((exp, i) => (
              <div key={i} className="mb-2 grid grid-cols-1 md:grid-cols-2 gap-2">
                <p><strong>Job Title:</strong> {exp.job_title}</p>
                <p><strong>Company:</strong> {exp.company}</p>
                <p><strong>Start Date:</strong> {exp.start_date}</p>
                <p><strong>End Date:</strong> {exp.end_date}</p>
                <p><strong>Responsibilities:</strong> {exp.responsibilities}</p>
              </div>
            ))
          }
        </div>

        {/* Skills & Qualifications */}
        <div className="border p-4 rounded bg-white">
          <h3 className="text-lg font-semibold mb-2">Skills & Qualifications</h3>
          {form.skills_and_qualifications.length > 0 ? (
            <ul className="list-disc pl-5 grid grid-cols-1 md:grid-cols-2 gap-2">
              {form.skills_and_qualifications.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          ) : (
            <p>No skills added.</p>
          )}
        </div>

        {/* Job Preferences */}
        <div className="border p-4 rounded bg-white">
          <h3 className="text-lg font-semibold mb-2">Job Preferences</h3>
          {form.job_preferences.length > 0 ? (
            <ul className="list-disc pl-5">
              {form.job_preferences.map((pref, i) => (
                <li key={i}>{pref}</li>
              ))}
            </ul>
          ) : (
            <p>No preferences added.</p>
          )}
        </div>

        {/* Attachments */}
        <div className="border p-4 rounded bg-white">
          <h3 className="text-lg font-semibold mb-2">Attachments</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <p><strong>Resume:</strong> {form.attachments?.resume?.name || "Not uploaded"}</p>
            <p><strong>Aadhaar Front:</strong> {form.attachments?.adhar_front?.name || "Not uploaded"}</p>
            <p><strong>Aadhaar Back:</strong> {form.attachments?.adhar_back?.name || "Not uploaded"}</p>
            <p><strong>PAN Front:</strong> {form.attachments?.pancard_front?.name || "Not uploaded"}</p>
            <p><strong>PAN Back:</strong> {form.attachments?.pancard_back?.name || "Not uploaded"}</p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-100"
          >
            ← Previous
          </button>
        )}
        <button
          type="button"
          disabled={submitting}
          onClick={onSubmit}
          className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </div>
  );
};

export default ReviewSubmit;
