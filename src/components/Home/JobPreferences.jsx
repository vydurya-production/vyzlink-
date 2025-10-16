import React, { useEffect, useState } from "react";
import useJobStore from "../../stores/useJobStore";

export default function JobPreferences({ form = {}, setForm, onNext, onPrev }) {
  const { jobCategories, getJobCategories } = useJobStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    getJobCategories();
  }, []);

  const togglePreference = (category) => {
    const current = Array.isArray(form.job_preferences) ? form.job_preferences : [];
    const exists = current.includes(category);
    const next = exists
      ? current.filter((c) => c !== category)
      : [...current, category];

    if (typeof setForm === "function") {
      setForm((prev) => ({
        ...(prev || {}),
        job_preferences: next,
      }));
    }
  };

  const isChecked = (category) =>
    Array.isArray(form.job_preferences) &&
    form.job_preferences.includes(category);

  // 🔎 Filter categories by search query
  const filteredCategories = jobCategories.filter((cat) =>
    cat.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm flex-1 flex flex-col min-h-[calc(100vh-40px)]">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-1">Find Your Next Job</h2>
        <p className="text-sm text-gray-500 mb-3">
          Complete the steps to apply for a job.
        </p>

        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 rounded-full"
            style={{ width: "71%", backgroundColor: "#0f766e" }}
          />
        </div>
        <div className="text-right text-xs text-gray-400 mt-1">71%</div>
      </div>

      {/* Body */}
      <div className="flex-1">
        <h3 className="text-lg font-medium mb-4">Job Preferences</h3>
        {/* 🔎 Search bar */}
        <div className="mb-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories..."
            className="w-full max-w-2xl border rounded px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          />
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Please provide your job preferences details.
        </p>


        {/* Categories grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat) => (
              <label
                key={cat.name}
                className="flex items-start gap-3 text-sm select-none cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-gray-300 focus:ring-0"
                  checked={isChecked(cat.name)}
                  onChange={() => togglePreference(cat.name)}
                />
                <span className="text-gray-800">{cat.name}</span>
              </label>
            ))
          ) : (
            <p className="text-sm text-gray-400 col-span-full">
              No categories found.
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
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
}
