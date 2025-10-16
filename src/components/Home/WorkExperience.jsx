import React from "react";
import { Trash2 } from "lucide-react";

const WorkExperience = ({ form, setForm, onNext, onPrev }) => {
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = [...prev.work_experience];
      updated[index] = { ...updated[index], [name]: value };
      return { ...prev, work_experience: updated };
    });
  };

  const addWorkExperience = () => {
    const last = form.work_experience[form.work_experience.length - 1];
    if (last && !Object.values(last).some((val) => val && val.trim() !== "")) {
      alert("Please fill in the current work experience details before adding another.");
      return;
    }

    setForm((prev) => ({
      ...prev,
      work_experience: [
        ...prev.work_experience,
        { job_title: "", company: "", start_date: "", end_date: "", responsibilities: "" },
      ],
    }));
  };

  const removeWorkExperience = (index) => {
    setForm((prev) => ({
      ...prev,
      work_experience: prev.work_experience.filter((_, i) => i !== index),
    }));
  };

  const onChangeExperience = (e) => {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      experience: value,
      work_experience:
        value === "Fresher"
          ? [{ job_title: "", company: "", start_date: "", end_date: "", responsibilities: "" }]
          : prev.work_experience,
    }));
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow flex-1 flex flex-col">
      <h2 className="text-2xl font-semibold">Find Your Next Job</h2>
      <p className="text-gray-600">Complete the 7 steps to apply for a job.</p>

      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Work Experience</span>
          <span>43%</span>
        </div>
        <div className="w-full h-1 bg-gray-200 rounded">
          <div className="h-1 bg-purple-500 rounded" style={{ width: "43%" }}></div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Work Experience</h3>
        <h5>Do you have any experience</h5>
        <div className="flex gap-6 items-center my-2">
          <label htmlFor="Fresher" className="flex items-center">
            Fresher
            <input
              id="Fresher"
              type="radio"
              value="Fresher"
              checked={form.experience === "Fresher"}
              onChange={onChangeExperience}
              className="ml-2"
            />
          </label>

          <label htmlFor="Experienced" className="flex items-center">
            Experienced
            <input
              id="Experienced"
              type="radio"
              value="Experienced"
              checked={form.experience === "Experienced"}
              onChange={onChangeExperience}
              className="ml-2"
            />
          </label>

          <label htmlFor="Internship" className="flex items-center">
            Internship
            <input
              id="Internship"
              type="radio"
              value="Internship"
              checked={form.experience === "Internship"}
              onChange={onChangeExperience}
              className="ml-2"
            />
          </label>
        </div>

        {form.experience !== "Fresher" && (
          <>
            <p className="text-gray-600 mb-4">
              Please provide your work experience details.
            </p>

            {form.work_experience.map((exp, index) => (
              <div
                key={index}
                className="grid md:grid-cols-2 gap-4 mb-4 border p-4 rounded bg-white relative"
              >
                <div>
                  <label className="block text-sm font-medium mb-1">Job Title</label>
                  <input
                    type="text"
                    name="job_title"
                    value={exp.job_title}
                    onChange={(e) => handleChange(index, e)}
                    placeholder="Software Engineer"
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Company <span className="text-sm pl-1">(optional)</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={exp.company}
                    onChange={(e) => handleChange(index, e)}
                    placeholder="Tech Solutions Inc."
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Start Date</label>
                  <input
                    type="date"
                    name="start_date"
                    value={exp.start_date}
                    onChange={(e) => handleChange(index, e)}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">End Date</label>
                  <input
                    type="date"
                    name="end_date"
                    value={exp.end_date}
                    onChange={(e) => handleChange(index, e)}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    Responsibilities
                  </label>
                  <textarea
                    name="responsibilities"
                    value={exp.responsibilities}
                    onChange={(e) => handleChange(index, e)}
                    placeholder="Describe your key responsibilities and achievements..."
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                {form.work_experience.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeWorkExperience(index)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addWorkExperience}
              className="w-full py-2 mt-2 border rounded text-gray-700 hover:bg-gray-100"
            >
              + Add Work Experience
            </button>
          </>
        )}
      </div>

      <div className="flex justify-between mt-auto">
        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-100"
          >
            ← Previous
          </button>
        )}
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};

export default WorkExperience;
