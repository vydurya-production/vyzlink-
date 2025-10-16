// src/components/adminDashboard/JobSeekers.jsx
import React, { useEffect, useState } from "react";
import useAdminStore from "../../stores/useAdminStore";
import { Trash2, Eye, X, DownloadCloud, Copy } from "lucide-react";

const JobSeekers = () => {
  const { getJobSeekers, jobSeekers = [], loadJobSeekers, deleteJobSeeker } = useAdminStore();

  const [deletedJobSeeker, setDeletedJobSeeker] = useState(null);
  const [selectedJobSeeker, setSelectedJobSeeker] = useState(null);

  useEffect(() => {
    getJobSeekers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatDateTime = (d) => {
    if (!d) return "-";
    try {
      return new Date(d).toLocaleString();
    } catch {
      return d;
    }
  };

  const Loader = () => (
    <div className="flex items-center justify-center h-28">
      <svg className="animate-spin h-8 w-8 text-teal-600" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
        <path className="opacity-75" d="M4 12a8 8 0 018-8v8z" fill="currentColor" />
      </svg>
    </div>
  );

  // Build display name from new schema fields
  const displayName = (b) => {
    const parts = [
      b?.first_name?.trim(),
      b?.middle_name?.trim(),
      b?.last_name?.trim(),
    ].filter(Boolean);
    console.log(parts)
    return parts.length > 0 ? parts.join(" ") : "Unnamed";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Job Seekers</h1>
        <div className="text-sm text-gray-500">{jobSeekers?.length ?? 0} total</div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-gray-800">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide hidden sm:table-cell">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide">Phone</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide hidden md:table-cell">Location</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide hidden lg:table-cell">Aadhaar</th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide">Created</th>
                <th className="px-6 py-3 text-center text-sm font-semibold uppercase tracking-wide w-36">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {loadJobSeekers ? (
                <tr>
                  <td colSpan={7} className="p-8">
                    <Loader />
                  </td>
                </tr>
              ) : !jobSeekers || jobSeekers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">No Job Seekers found.</td>
                </tr>
              ) : (
                jobSeekers.map((b) => (
                  <tr key={b?._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 align-top">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-sm font-semibold">
                          {displayName(b).split(" ").map(s => s[0]).slice(0,2).join("")}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-800">{displayName(b)}</div>
                          <div className="text-xs text-gray-400">
                            {b?.city ? `${b.city}${b?.state ? ", " + b.state : ""}` : (b?.address ? b.address.split(",")[0] : "")}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 align-top hidden sm:table-cell">
                      <div className="text-sm text-gray-700">{b?.email ?? "—"}</div>
                    </td>

                    <td className="px-6 py-4 align-top">
                      <div className="text-sm text-gray-700">{b?.phone ?? "—"}</div>
                    </td>

                    <td className="px-6 py-4 align-top hidden md:table-cell">
                      <div className="text-sm text-gray-700 truncate max-w-xs">{b?.address ?? "—"}</div>
                    </td>

                    <td className="px-6 py-4 align-top hidden lg:table-cell">
                      <div className="text-sm text-gray-700">{b?.adhar_no ?? "—"}</div>
                    </td>

                    <td className="px-6 py-4 align-top">
                      <div className="text-sm text-gray-600">{b?.createdAt ? formatDateTime(b.createdAt) : "-"}</div>
                    </td>

                    <td className="px-6 py-4 text-center align-top">
                      <div className="inline-flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedJobSeeker(b)}
                          className="p-2 rounded-md hover:bg-gray-100 transition"
                          aria-label="View"
                          title="View"
                        >
                          <Eye size={18} className="text-blue-600" />
                        </button>

                        <button
                          onClick={() => setDeletedJobSeeker(b)}
                          className="p-2 rounded-md hover:bg-gray-100 transition"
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
      {deletedJobSeeker && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-lg shadow-xl overflow-hidden border border-gray-200">
            <div className="flex items-center justify-between px-6 py-4 bg-red-50">
              <h3 className="text-lg font-semibold text-red-700">Confirm Delete</h3>
              <button onClick={() => setDeletedJobSeeker(null)} className="p-1">
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            <div className="p-6 text-gray-700">
              <p className="mb-4">Are you sure you want to delete <strong>{displayName(deletedJobSeeker)}</strong>? This action cannot be undone.</p>

              <div className="flex justify-end gap-3">
                <button onClick={() => setDeletedJobSeeker(null)} className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200">Cancel</button>
                <button
                  onClick={() => {
                    if (deletedJobSeeker?._id) deleteJobSeeker(deletedJobSeeker._id);
                    setDeletedJobSeeker(null);
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Job Seeker Details Modal */}
      {selectedJobSeeker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedJobSeeker(null)}
          />

          <div className="relative z-50 max-w-5xl w-full bg-white rounded-2xl shadow-xl overflow-auto max-h-[90vh] p-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-semibold text-lg">
                  {displayName(selectedJobSeeker).split(" ").map(s => s[0]).slice(0,2).join("")}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold">{displayName(selectedJobSeeker)}</h2>
                  <div className="text-sm text-gray-500 mt-1">{selectedJobSeeker?.email ?? "No email"}</div>
                  <div className="mt-1 text-sm text-gray-500">{selectedJobSeeker?.phone ?? "No phone"}</div>
                  <div className="mt-1 text-sm text-gray-500">{selectedJobSeeker?.linkedInOrSocialMedia ?? "No links"}</div>
                  <div className="mt-1 text-sm text-gray-500">Highest Education: {selectedJobSeeker?.highest_education ?? "None"}</div>
                  <div className="mt-1 text-sm text-gray-500">Experience Status: {selectedJobSeeker?.experience ?? ""}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {selectedJobSeeker?.attachments?.resume && (
                  <a
                    href={selectedJobSeeker.attachments.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white border text-sm hover:bg-gray-50"
                  >
                    <DownloadCloud size={16} /> Resume
                  </a>
                )}

                {selectedJobSeeker?.email && (
                  <button
                    onClick={() => navigator.clipboard?.writeText(selectedJobSeeker.email)}
                    title="Copy email"
                    className="p-2 rounded-md hover:bg-gray-100"
                  >
                    <Copy size={16} />
                  </button>
                )}

                <button
                  onClick={() => setSelectedJobSeeker(null)}
                  className="rounded-full p-2 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left column: Personal & attachments */}
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Personal Info</div>
                  <div className="mt-2 text-sm text-gray-700 space-y-1">
                    <div><strong>Address:</strong> {selectedJobSeeker?.address ?? "—"}</div>
                    <div><strong>Location:</strong> {selectedJobSeeker?.city ?? "—"} {selectedJobSeeker?.pincode ? `• ${selectedJobSeeker.pincode}` : ""}</div>
                    <div><strong>Aadhaar No:</strong> {selectedJobSeeker?.adhar_no ?? "—"}</div>
                    <div><strong>PAN No:</strong> {selectedJobSeeker?.pancard_no ?? "—"}</div>
                    <div><strong>Joined:</strong> {selectedJobSeeker?.createdAt ? formatDateTime(selectedJobSeeker.createdAt) : "-"}</div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Attachments</div>
                  <div className="mt-3 space-y-3 text-sm text-gray-700">
                    <div>
                      <strong>Resume:</strong>{" "}
                      {selectedJobSeeker?.attachments?.resume ? (
                        <a href={selectedJobSeeker.attachments.resume} target="_blank" rel="noreferrer" className="text-blue-600 underline">Download</a>
                      ) : (
                        "Not uploaded"
                      )}
                    </div>

                    <div>
                      <strong>Aadhaar Front:</strong>
                      {selectedJobSeeker?.attachments?.adhar_front ? (
                        <div className="mt-2">
                          <a href={selectedJobSeeker.attachments.adhar_front} target="_blank" rel="noreferrer">
                            <img src={selectedJobSeeker.attachments.adhar_front} alt="Aadhaar front" className="w-40 h-24 object-cover rounded border" />
                          </a>
                        </div>
                      ) : (
                        <div className="text-gray-400">Not uploaded</div>
                      )}
                    </div>

                    <div>
                      <strong>Aadhaar Back:</strong>
                      {selectedJobSeeker?.attachments?.adhar_back ? (
                        <div className="mt-2">
                          <a href={selectedJobSeeker.attachments.adhar_back} target="_blank" rel="noreferrer">
                            <img src={selectedJobSeeker.attachments.adhar_back} alt="Aadhaar back" className="w-40 h-24 object-cover rounded border" />
                          </a>
                        </div>
                      ) : (
                        <div className="text-gray-400">Not uploaded</div>
                      )}
                    </div>

                    <div>
                      <strong>PAN Front:</strong>
                      {selectedJobSeeker?.attachments?.pancard_front ? (
                        <div className="mt-2">
                          <a href={selectedJobSeeker.attachments.pancard_front} target="_blank" rel="noreferrer">
                            <img src={selectedJobSeeker.attachments.pancard_front} alt="PAN front" className="w-40 h-24 object-cover rounded border" />
                          </a>
                        </div>
                      ) : (
                        <div className="text-gray-400">Not uploaded</div>
                      )}
                    </div>

                    <div>
                      <strong>PAN Back:</strong>
                      {selectedJobSeeker?.attachments?.pancard_back ? (
                        <div className="mt-2">
                          <a href={selectedJobSeeker.attachments.pancard_back} target="_blank" rel="noreferrer">
                            <img src={selectedJobSeeker.attachments.pancard_back} alt="PAN back" className="w-40 h-24 object-cover rounded border" />
                          </a>
                        </div>
                      ) : (
                        <div className="text-gray-400">Not uploaded</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column: Education, Work, Skills, Preferences */}
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Education</div>
                  <div className="mt-3 space-y-3">
                    {Array.isArray(selectedJobSeeker?.education) && selectedJobSeeker.education.length > 0 ? (
                      selectedJobSeeker.education.map((edu, idx) => (
                        <div key={idx} className="p-3 rounded border border-gray-100 bg-white">
                          <div className="font-medium">{edu.degree ?? "Degree"} {edu.major ? `— ${edu.major}` : ""}</div>
                          <div className="text-sm text-gray-500">{edu.university ?? "University"}</div>
                          <div className="text-xs text-gray-400">{edu.graduation_year ?? "Year not provided"}</div>
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-gray-400">No education details</div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Work Experience</div>
                  <div className="mt-3 space-y-3">
                    {Array.isArray(selectedJobSeeker?.work_experience) && selectedJobSeeker.work_experience.length > 0 ? (
                      selectedJobSeeker.work_experience.map((we, idx) => (
                        <div key={idx} className="p-3 rounded border border-gray-100 bg-white">
                          <div className="font-medium">{we.job_title ?? "Title"} • {we.company ?? "Company"}</div>
                          <div className="text-sm text-gray-500">
                            {we.start_date ? new Date(we.start_date).toLocaleDateString() : "-"} — {we.end_date ? new Date(we.end_date).toLocaleDateString() : "Present"}
                          </div>
                          {we.responsibilities && <div className="mt-2 text-sm text-gray-700">{we.responsibilities}</div>}
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-gray-400">No work experience</div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Skills & Preferences</div>
                  <div className="mt-3">
                    <div className="text-sm text-gray-700 mb-2">Skills</div>
                    {Array.isArray(selectedJobSeeker?.skills_and_qualifications) && selectedJobSeeker.skills_and_qualifications.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {selectedJobSeeker.skills_and_qualifications.map((s, i) => (
                          <span key={i} className="text-xs px-2 py-1 rounded-md bg-white border text-gray-700">{s}</span>
                        ))}
                      </div>
                    ) : (
                      <div className="text-sm text-gray-400">No skills listed</div>
                    )}

                    <div className="text-sm text-gray-700 mt-4 mb-2">Preferences</div>
                    {Array.isArray(selectedJobSeeker?.job_preferences) && selectedJobSeeker.job_preferences.length > 0 ? (
                      <ul className="list-disc pl-5 text-sm text-gray-700">
                        {selectedJobSeeker.job_preferences.map((p, i) => (
                          <li key={i}>{p?.name ?? p ?? "Preference"}</li>
                        ))}
                      </ul>
                    ) : (
                      <div className="text-sm text-gray-400">No preferences</div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Raw JSON preview */}
            <div className="mt-6">
              <div className="text-sm text-gray-500">Raw data</div>
              <pre className="mt-2 text-xs max-h-40 overflow-auto bg-slate-50 p-3 rounded">{JSON.stringify(selectedJobSeeker, null, 2)}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobSeekers;
