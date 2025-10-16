import React from "react";
import { Trash2 } from "lucide-react";

const Skills = ({ form, setForm, onNext, onPrev }) => {

  // Handle skill change
  const handleSkillChange = (index, e) => {
    const updated = [...form.skills_and_qualifications];
    updated[index] = e.target.value;
    setForm((prev) => ({ ...prev, skills_and_qualifications: updated }));
  };

  // Add new skill
  const addSkill = () => {
  //   const last = form.skills_and_qualifications[form.skills_and_qualifications.length - 1];

  // // Check if last entry has at least one non-empty value
  // const isFilled = last && last.trim() !== ""

  // if (!isFilled) {
  //   alert("Please fill in the current skill details before adding another.");
  //   return;
  // }
    setForm((prev) => ({
      ...prev,
      skills_and_qualifications: [...prev.skills_and_qualifications, ""],
    }));
  };

  // Remove skill
  const removeSkill = (index) => {
    const updated = [...form.skills_and_qualifications];
    updated.splice(index, 1);
    setForm((prev) => ({ ...prev, skills_and_qualifications: updated }));
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow flex-1 flex flex-col">
      {/* Header */}
      <h2 className="text-2xl font-semibold">Find Your Next Job</h2>
      <p className="text-gray-600">Complete the 7 steps to apply for a job.</p>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Skills & Qualifications</span>
          <span>57%</span>
        </div>
        <div className="w-full h-1 bg-gray-200 rounded">
          <div
            className="h-1 bg-purple-500 rounded"
            style={{ width: "57%" }}
          ></div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Skills & Qualifications</h3>
        <p className="text-gray-600 mb-4">
          Please provide your skills & qualifications details.
        </p>



        {/* Skills */}
        <div>
          <label className="block text-sm font-medium mb-2">Key Skills</label>
          {form.skills_and_qualifications.map((skill, index) => (
            <div key={index} className="flex items-center mb-2 relative">
              <input
                type="text"
                value={skill}
                onChange={(e) => handleSkillChange(index, e)}
                placeholder="Please provide your skills here ...."
                className="w-full border rounded px-3 py-2"
              />
              {form.skills_and_qualifications.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSkill(index)}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          ))}

          {/* Add Skill Button */}
          <button
            type="button"
            onClick={addSkill}
            className="w-full py-2 mt-2 border rounded text-gray-700 hover:bg-gray-100"
          >
            + Add Skill
          </button>
        </div>
      </div>

      {/* Navigation Buttons */}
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

export default Skills;
