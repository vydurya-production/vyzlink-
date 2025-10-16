import React from "react";
import { Trash2 } from "lucide-react";

const Education = ({ form, setForm, onNext, onPrev }) => {
  // Handle change for a specific education entry
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = [...prev.education];
      updated[index] = { ...updated[index], [name]: value };
      return { ...prev, education: updated };
    });
  };

  // Add new education entry
  const addEducation = () => {
    const last = form.education[form.education.length - 1];

    if (!last || Object.values(last).every((val) => !val || val.trim() === "")) {
      alert("Please fill in the current education details before adding another.");
      return;
    }

    setForm((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { degree: "", major: "", university: "", graduation_year: "" },
      ],
    }));
  };

  // Remove an education entry
  const removeEducation = (index) => {
    setForm((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  // Handle highest education change
  const onChangeHighestEducation = (e) => {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      highest_education: value,
      education:
        value === "" ? [{ degree: "", major: "", university: "", graduation_year: "" }] : prev.education,
    }));
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow flex-1 flex flex-col">
      <h2 className="text-2xl font-semibold">Find Your Next Job</h2>
      <p className="text-gray-600">Complete the 7 steps to apply for a job.</p>

      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Education</span>
          <span>29%</span>
        </div>
        <div className="w-full h-1 bg-gray-200 rounded">
          <div className="h-1 bg-purple-500 rounded" style={{ width: "29%" }}></div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Education</h3>
        <p className="text-gray-600 mb-4">Please provide your education details.</p>

        <p>Your highest education</p>
        <select
          name="highest_education"
          value={form.highest_education}
          onChange={onChangeHighestEducation}
          className="border my-4 text-lg px-3"
        >
          <option value="">None</option>
          <option value="10">10</option>
          <option value="+2">+2</option>
          <option value="Diploma">Diploma</option>
          <option value="Graduate">Graduate</option>
          <option value="PG">PG</option>
          <option value="PHD">PHD</option>
        </select>

        {form.highest_education && (
          <>
            {form.education.map((edu, index) => (
              <div
                key={index}
                className="grid md:grid-cols-2 gap-4 mb-4 border p-4 rounded bg-white relative"
              >
                <div>
                  <label className="block text-sm font-medium mb-1">Degree</label>
                  <input
                    type="text"
                    name="degree"
                    value={edu.degree}
                    onChange={(e) => handleChange(index, e)}
                    placeholder="10th, +2, BBA..."
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Major <span className="text-sm pl-1">(optional)</span>
                  </label>
                  <input
                    type="text"
                    name="major"
                    value={edu.major}
                    onChange={(e) => handleChange(index, e)}
                    placeholder="Computer Science, History..."
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">School/College</label>
                  <input
                    type="text"
                    name="university"
                    value={edu.university}
                    onChange={(e) => handleChange(index, e)}
                    placeholder="School or College"
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Graduation Year</label>
                  <input
                    type="text"
                    name="graduation_year"
                    value={edu.graduation_year}
                    onChange={(e) => handleChange(index, e)}
                    placeholder="2020"
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                {form.education.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEducation(index)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addEducation}
              className="w-full py-2 mt-2 border rounded text-gray-700 hover:bg-gray-100"
            >
              + Add Education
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

export default Education;
