import React, { useState, useEffect } from "react";
import useAdminStore from "../../stores/useAdminStore";
import { Trash2, X } from "lucide-react";

const JobCategory = () => {
  const Loader = () => (
    <div className="flex items-center justify-center h-24">
      <svg className="animate-spin h-6 w-6 text-indigo-600" viewBox="0 0 24 24">
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
        />
        <path
          className="opacity-75"
          d="M4 12a8 8 0 018-8v8z"
          fill="currentColor"
        />
      </svg>
    </div>
  );

  const {
    getJobCategories,
    jobCategories,
    loadJobCategories,
    deleteJobCategory,
    createJobCategory
  } = useAdminStore();

  const [deletedJobCategory, setDeletedJobCategory] = useState(null);
  const [JobCategoryToCreate, setJobCategoryToCreate] = useState(false)

  const [category, setCategory] = useState("");

  const handleSend = () => {
    createJobCategory(category)
    setCategory("");
    setJobCategoryToCreate(false)
  };

  const handleCancel = () => {
    setCategory("");
    setJobCategoryToCreate(false)
  };

  useEffect(() => {
    getJobCategories();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
        Job Categories
        </h1>
        <button
            onClick={() => setJobCategoryToCreate(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-200"
          >
            + Add Category
        </button>
      </div>

      {loadJobCategories ? (
        <Loader />
      ) : jobCategories.length === 0 ? (
        <div className="p-8 text-center text-gray-500 bg-white rounded-lg shadow">
          No Job Categories found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {jobCategories.map((b, index) => (
            <div
              key={b?._id ?? index}
              className="bg-white shadow-md rounded-xl p-4 flex items-center justify-between 
                         hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              {/* Category Name */}
              <div className="flex-1 flex items-center justify-center text-center">
                <span className="text-base font-semibold text-gray-800 truncate">
                  {b?.name ?? "Unknown"}
                </span>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => setDeletedJobCategory(b)}
                className="px-3 py-1.5 rounded-full text-sm font-medium 
                           bg-red-50 text-red-600 hover:bg-red-100 transition"
                aria-label="Delete"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletedJobCategory && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-md rounded-lg shadow-xl relative overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 bg-red-600">
              <h3 className="text-xl font-semibold text-white">
                Confirm Delete
              </h3>
              <button
                onClick={() => setDeletedJobCategory(null)}
                className="p-1 hover:bg-red-700 rounded-full"
              >
                <X size={22} className="text-white" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 text-gray-700 text-base">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-red-600">
                {deletedJobCategory?.name}
              </span>
              ? This action cannot be undone.
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-4 p-5 border-t">
              <button
                onClick={() => setDeletedJobCategory(null)}
                className="bg-gray-200 text-gray-800 px-5 py-2.5 rounded-md hover:bg-gray-300 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (deletedJobCategory?._id)
                    deleteJobCategory(deletedJobCategory._id);
                  setDeletedJobCategory(null);
                }}
                className="bg-red-600 text-white px-5 py-2.5 rounded-md hover:bg-red-700 font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {JobCategoryToCreate && (
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-md rounded-lg shadow-xl relative border border-gray-200">
          {/* Page Title - Left aligned */}
            <h1 className="text-3xl font-bold text-gray-800 mb-8 self-start p-2">
              Category
            </h1>

            {/* Card */}
            <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-6 transform transition-all hover:shadow-2xl">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">Add Category</h2>

              {/* Input */}
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Category name
              </label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Enter category..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none transition-all"
                rows="4"
              />

              {/* Buttons */}
              <div className="flex gap-4 mt-6">
                <button
                  onClick={(handleSend)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg shadow-md transform hover:scale-[1.02] transition-all duration-200"
                >
                  Send
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-3 rounded-lg shadow-md transform hover:scale-[1.02] transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobCategory;
