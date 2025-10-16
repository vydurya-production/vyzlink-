// src/components/adminDashboard/Jobs.jsx
import React, { useEffect, useState } from "react";
import useAdminStore from "../../stores/useAdminStore";
import { Trash2, Eye, X } from "lucide-react";

const Jobs = () => {
  const Loader = () => (
    <div className="flex items-center justify-center h-24">
      <svg className="animate-spin h-6 w-6 text-indigo-600" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
        <path className="opacity-75" d="M4 12a8 8 0 018-8v8z" fill="currentColor" />
      </svg>
    </div>
  );

  const { getJobs, jobs = [], loadJobs, deleteJob } = useAdminStore();

  const [deletedJob, setDeletedJob] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    getJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // helper to normalize job object (handles application-style objects where job is nested)
  const resolveJobObj = (maybeObj) => {
    if (!maybeObj) return null;
    if (maybeObj.job && typeof maybeObj.job === "object") return maybeObj.job;
    if (maybeObj.title || maybeObj._id) return maybeObj;
    return null;
  };

  const formatDate = (d) => {
    if (!d) return "-";
    try {
      return new Date(d).toLocaleDateString();
    } catch {
      return d;
    }
  };

  const formatDateTime = (d) => {
    if (!d) return "-";
    try {
      return new Date(d).toLocaleString();
    } catch {
      return d;
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">Jobs</h1>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-gray-800">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">TITLE</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">CATEGORY</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">LOCATION</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">APPLICATION DEADLINE</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">RECRUITER</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">CREATED AT</th>
                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide w-36">ACTIONS</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {loadJobs ? (
                <tr>
                  <td colSpan={8} className="p-8">
                    <Loader />
                  </td>
                </tr>
              ) : !jobs || jobs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">No Jobs found.</td>
                </tr>
              ) : (
                jobs.map((b, index) => (
                  <tr key={b?._id ?? index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-5 align-top">
                      <div className="text-base font-medium text-gray-800">{b?.title ?? "Unknown Title"}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">
                        {typeof b?.category === "object" ? b.category?.name ?? b.category : b?.category ?? "Uncategorized"}
                      </div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.location ?? "Unknown"}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.application_deadline ? formatDate(b.application_deadline) : "-"}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.recruiter ? (b.recruiter?.name ?? b.recruiter) : "Unknown"}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.createdAt ? formatDateTime(b.createdAt) : "-"}</div>
                    </td>

                    <td className="px-6 py-5 text-center align-top">
                      <div className="inline-flex items-center justify-center gap-3">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedJob(b); }}
                          className="p-2 rounded-full hover:bg-gray-100 transition"
                          aria-label="View"
                          title="View"
                        >
                          <Eye size={18} className="text-blue-600" />
                        </button>

                        <button
                          onClick={(e) => { e.stopPropagation(); setDeletedJob(b); }}
                          className="p-2 rounded-full hover:bg-gray-100 transition"
                          aria-label="Delete"
                          title="Delete"
                        >
                          <Trash2 size={18} className="text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deletedJob && (
        <div className="fixed inset-0 z-50 bg-white/30 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-md rounded-lg shadow-xl relative overflow-y-auto max-h-[90vh] border border-gray-200">
            <div className="flex justify-between items-center px-6 py-5 bg-gray-300">
              <h3 className="text-2xl font-semibold text-gray-800">Confirm Delete</h3>
              <button onClick={() => setDeletedJob(null)} className="p-1">
                <X size={24} className="text-gray-600 hover:text-red-500" />
              </button>
            </div>

            <div className="p-6 text-gray-700 text-base">
              Are you sure you want to delete the job <strong>{deletedJob?.title}</strong>? This action cannot be undone.
            </div>

            <div className="flex justify-center gap-4 p-5">
              <button onClick={() => setDeletedJob(null)} className="bg-gray-300 text-gray-800 px-5 py-2.5 rounded hover:bg-gray-400 text-lg font-semibold">Cancel</button>
              <button onClick={() => { if (deletedJob?._id) deleteJob(deletedJob._id); setDeletedJob(null); }} className="bg-red-600 text-white px-5 py-2.5 rounded hover:bg-red-700 text-lg font-semibold">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Job Details Modal (no action buttons) */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedJob(null)} />

          <div className="relative z-50 max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-auto max-h-[90vh] p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                {(() => {
                  const jobObj = resolveJobObj(selectedJob) ?? {};
                  return (
                    <>
                      <h2 className="text-2xl font-semibold">{jobObj.title ?? "Untitled Job"}</h2>
                      <div className="text-sm text-gray-500 mt-1">
                        {jobObj.location ?? "Location not specified"} • {jobObj.employment_type ?? "-"}
                      </div>
                      <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">
                        {typeof jobObj.category === "object" ? jobObj.category?.name ?? "Uncategorized" : jobObj.category ?? "Uncategorized"}
                      </div>
                    </>
                  );
                })()}
              </div>

              <div className="flex items-start gap-2">
                <button onClick={() => setSelectedJob(null)} className="rounded-full p-2 hover:bg-gray-100">
                  <X size={22} />
                </button>
              </div>
            </div>

            {/* Modal content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm text-gray-500">Description</h3>
                <p className="mt-2 text-gray-700 whitespace-pre-line">{resolveJobObj(selectedJob)?.description ?? "No description provided."}</p>

                <div className="mt-4">
                  <h3 className="text-sm text-gray-500">Skills</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(() => {
                      const skills = resolveJobObj(selectedJob)?.skills_required ?? [];
                      const arr = Array.isArray(skills) ? skills : (typeof skills === "string" ? skills.split(",").map(s => s.trim()).filter(Boolean) : []);
                      return arr.length ? arr.map((s, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-700">{s}</span>
                      )) : <div className="text-xs text-gray-400 italic">No skills specified</div>;
                    })()}
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-sm text-gray-500">Application Deadline</h3>
                  <div className="mt-1 text-gray-700">{resolveJobObj(selectedJob)?.application_deadline ? formatDate(resolveJobObj(selectedJob).application_deadline) : "None"}</div>
                </div>
              </div>

              <div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500">Employment Type</div>
                      <div className="font-medium mt-1 text-gray-800">{resolveJobObj(selectedJob)?.employment_type ?? "-"}</div>
                    </div>

                    <div>
                      <div className="text-sm text-gray-500">Status</div>
                      <div className="font-medium mt-1 text-gray-800">{resolveJobObj(selectedJob)?.status ?? "-"}</div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-sm text-gray-500">Salary</div>
                    <div className="font-medium mt-1 text-gray-800">
                      {(() => {
                        const salary = resolveJobObj(selectedJob)?.salary_range ?? null;
                        if (salary && (salary.min || salary.max)) {
                          const min = salary.min ? `₹${Number(salary.min).toLocaleString()}` : "";
                          const max = salary.max ? `₹${Number(salary.max).toLocaleString()}` : "";
                          return `${min}${min && max ? " - " : ""}${max}`;
                        }
                        return "Not specified";
                      })()}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-sm text-gray-500">Posted</div>
                    <div className="font-medium mt-1 text-gray-800">{resolveJobObj(selectedJob)?.createdAt ? formatDateTime(resolveJobObj(selectedJob).createdAt) : "-"}</div>
                  </div>

                  <div className="mt-4">
                    <div className="text-sm text-gray-500">Location</div>
                    <div className="font-medium mt-1 text-gray-800">{resolveJobObj(selectedJob)?.location ?? "-"}</div>
                  </div>
                </div>
              </div>
            </div>

            <details className="text-xs text-gray-500 mt-6">
              <summary className="cursor-pointer">Raw job data</summary>
              <pre className="mt-2 text-xs max-h-48 overflow-auto bg-slate-50 p-2 rounded">
                {JSON.stringify(resolveJobObj(selectedJob) ?? selectedJob, null, 2)}
              </pre>
            </details>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;
