// src/components/RecruiterJobsDashboard.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useRecruiterStore from "../stores/useRecruiterStore";
import useJobStore from "../stores/useJobStore";

export default function RecruiterDashboard({ authToken = null }) {
  // recruiter store selectors
  const jobs = useRecruiterStore((s) => s.jobs);
  const loadJobs = useRecruiterStore((s) => s.loadJobs);
  const getJobs = useRecruiterStore((s) => s.getJobs);
  const createJob = useRecruiterStore((s) => s.createJob);
  const updateJob = useRecruiterStore((s) => s.updateJob);
  const deleteJob = useRecruiterStore((s) => s.deleteJob);

  // applicants selectors & action
  const getApplicants = useRecruiterStore((s) => s.getApplicants);
  const applicants = useRecruiterStore((s) => s.applicants);
  const loadApplicants = useRecruiterStore((s) => s.loadApplicants);

  // job categories store
  const jobCategories = useJobStore((s) => s.jobCategories);
  const getJobCategories = useJobStore((s) => s.getJobCategories);

  // local UI state
  const [error, setError] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isApplicantsOpen, setIsApplicantsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const initialForm = {
    title: "",
    category: "", // now category name string
    description: "",
    location: "",
    skills_required: "",
    application_deadline: "",
    status: "Open",
    employment_type: "Full-time",
    salary_min: "",
    salary_max: "",
  };
  const [form, setForm] = useState(initialForm);
  const [formErrors, setFormErrors] = useState({});

  // load jobs + categories on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      setError(null);
      try {
        await Promise.all([getJobs(), getJobCategories()]);
      } catch (err) {
        if (!mounted) return;
        const msg =
          err?.response?.data?.message ?? err?.message ?? "Failed to load jobs or categories";
        setError(msg);
      }
    })();
    return () => (mounted = false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- CRUD modal handlers ----------
  function openCreate() {
    setForm(initialForm);
    setFormErrors({});
    setSelectedJob(null);
    setIsCreateOpen(true);
  }
  function closeCreate() {
    if (!submitting) setIsCreateOpen(false);
  }

  function openEdit(job) {
    setSelectedJob(job);
    // set category to name if populated, or use string if job.category already a name
    const categoryName =
      job?.category?.name ?? (typeof job?.category === "string" ? job.category : "");
    setForm({
      title: job.title || "",
      category: categoryName,
      description: job.description ?? "",
      location: job.location ?? "",
      skills_required: Array.isArray(job.skills_required)
        ? job.skills_required.join(", ")
        : job.skills_required || "",
      application_deadline: job.application_deadline
        ? new Date(job.application_deadline).toISOString().slice(0, 10)
        : "",
      status: job.status ?? "Open",
      employment_type: job.employment_type ?? "Full-time",
      salary_min: job.salary_range?.min ?? "",
      salary_max: job.salary_range?.max ?? "",
    });
    setFormErrors({});
    setIsEditOpen(true);
  }
  function closeEdit() {
    if (!submitting) {
      setIsEditOpen(false);
      setSelectedJob(null);
    }
  }

  function openDelete(job) {
    setSelectedJob(job);
    setIsDeleteOpen(true);
  }
  function closeDelete() {
    if (!submitting) {
      setIsDeleteOpen(false);
      setSelectedJob(null);
    }
  }

  function openDetails(job) {
    setSelectedJob(job);
    setIsDetailsOpen(true);
  }
  function closeDetails() {
    if (!submitting) {
      setIsDetailsOpen(false);
      setSelectedJob(null);
    }
  }

  // ---------- Applicants: open modal immediately, then fetch ----------
  async function openApplicants(e, job) {
    e.stopPropagation();
    setSelectedJob(job);
    setIsApplicantsOpen(true);        // open modal immediately (shows loading)
    getApplicants(job._id ?? job.id); // trigger fetch (no await) - store manages loading
  }
  function closeApplicants() {
    setIsApplicantsOpen(false);
    setSelectedJob(null);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function validate() {
    const errs = {};
    if (!form.title || form.title.trim().length < 3)
      errs.title = "Title is required (min 3 chars)";
    if (!form.employment_type) errs.employment_type = "Employment type is required";
    if (!form.category) errs.category = "Category (name) is required";
    if (form.salary_min && form.salary_max) {
      const min = Number(form.salary_min);
      const max = Number(form.salary_max);
      if (Number.isFinite(min) && Number.isFinite(max) && min > max)
        errs.salary_max = "Max must be >= Min";
    }
    return errs;
  }

  async function handleCreate(e) {
    e.preventDefault();
    const errs = validate();
    setFormErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitting(true);
    setFormErrors((f) => ({ ...f, server: null }));

    const payload = {
      title: form.title,
      // now pass category as name string
      category: form.category || undefined,
      description: form.description,
      location: form.location,
      skills_required: form.skills_required
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      application_deadline: form.application_deadline
        ? new Date(form.application_deadline).toISOString()
        : undefined,
      status: form.status,
      employment_type: form.employment_type,
      salary_range: {
        min: form.salary_min ? Number(form.salary_min) : undefined,
        max: form.salary_max ? Number(form.salary_max) : undefined,
      },
    };

    try {
      await createJob(payload);
      setIsCreateOpen(false);
      setForm(initialForm);
      setFormErrors({});
    } catch (err) {
      const validation = err?.response?.data?.errors;
      const message = err?.response?.data?.message ?? err?.message ?? "Failed to create job";
      if (Array.isArray(validation) && validation.length > 0) {
        setFormErrors((f) => ({ ...f, server: validation.join(" | ") }));
      } else {
        setFormErrors((f) => ({ ...f, server: message }));
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleEdit(e) {
    e.preventDefault();
    const errs = validate();
    setFormErrors(errs);
    if (Object.keys(errs).length) return;
    if (!selectedJob) return;
    setSubmitting(true);
    setFormErrors((f) => ({ ...f, server: null }));

    const payload = {
      title: form.title,
      // category is name string now
      category: form.category || undefined,
      description: form.description,
      location: form.location,
      skills_required: form.skills_required
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      application_deadline: form.application_deadline
        ? new Date(form.application_deadline).toISOString()
        : undefined,
      status: form.status,
      employment_type: form.employment_type,
      salary_range: {
        min: form.salary_min ? Number(form.salary_min) : undefined,
        max: form.salary_max ? Number(form.salary_max) : undefined,
      },
    };

    try {
      await updateJob(selectedJob._id ?? selectedJob.id, payload);
      setIsEditOpen(false);
      setSelectedJob(null);
      setForm(initialForm);
    } catch (err) {
      const validation = err?.response?.data?.errors;
      const message = err?.response?.data?.message ?? err?.message ?? "Failed to update job";
      if (Array.isArray(validation) && validation.length > 0) {
        setFormErrors((f) => ({ ...f, server: validation.join(" | ") }));
      } else {
        setFormErrors((f) => ({ ...f, server: message }));
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!selectedJob) return;
    setSubmitting(true);
    try {
      await deleteJob(selectedJob._id ?? selectedJob.id);
      setIsDeleteOpen(false);
      setSelectedJob(null);
      setIsDetailsOpen(false);
    } catch (err) {
      // store handles toasts
    } finally {
      setSubmitting(false);
    }
  }

  // resolve category name (category may be populated object, or already a name string, or an id)
  const resolveCategoryName = (job) => {
    if (!job) return "Uncategorized";
    // if populated object
    if (job.category && typeof job.category === "object" && job.category.name) return job.category.name;
    // if category already a name string
    if (job.category && typeof job.category === "string") {
      // check if string looks like an ObjectId (24 hex chars) — if so try to resolve by id
      if (/^[0-9a-fA-F]{24}$/.test(job.category)) {
        const found = jobCategories.find((c) => String(c._id) === String(job.category));
        return found?.name ?? "Uncategorized";
      }
      return job.category;
    }
    // fallback: try to find by id in jobCategories
    const found = jobCategories.find((c) => String(c._id) === String(job.category?._id ?? job.category));
    return found?.name ?? "Uncategorized";
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">My Jobs</h1>
            <p className="text-sm text-gray-500 mt-1">Manage the jobs you've posted. Create, edit, or close listings quickly.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={openCreate}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-0.5 transition"
            >
              Create Job
            </button>
          </div>
        </header>

        <main>
          {loadJobs ? (
            <div className="py-12 text-center text-gray-500">Loading jobs...</div>
          ) : error ? (
            <div className="py-12 text-center text-red-500">{error}</div>
          ) : !jobs || jobs.length === 0 ? (
            <div className="p-12 bg-white border rounded-lg text-center">
              <h3 className="text-lg font-semibold">No jobs yet</h3>
              <p className="text-sm text-gray-500 mt-2">Click the "Create Job" button to publish your first job posting.</p>
              <div className="mt-4">
                <button onClick={openCreate} className="px-4 py-2 rounded-md bg-blue-600 text-white">Create Job</button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <article
                  key={job._id || job.id}
                  role="button"
                  onClick={() => openDetails(job)}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition min-h-[280px] flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        <div className="text-sm text-gray-500 mt-1">{job.location || "Remote / Not specified"}</div>
                        <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">{resolveCategoryName(job)}</div>
                      </div>

                      <div className="text-right">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${job.status === "Open" ? "bg-green-100 text-green-800" : job.status === "Draft" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-700"}`}>
                          {job.status}
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-gray-600 line-clamp-4">{job.description || "No description"}</p>

                    <div className="mt-4 flex items-center gap-2 flex-wrap">
                      {(Array.isArray(job.skills_required) ? job.skills_required : (job.skills_required ? job.skills_required.split(",").map(s => s.trim()) : [])).slice(0, 6).map((s, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 rounded-md bg-gray-100">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      {(job.salary_range?.min || job.salary_range?.max) ? (
                        <div>{job.salary_range?.min ? `₹${Number(job.salary_range.min).toLocaleString()}` : ""}{job.salary_range?.min && job.salary_range?.max ? " - " : ""}{job.salary_range?.max ? `₹${Number(job.salary_range.max).toLocaleString()}` : ""}</div>
                      ) : <div className="italic">Salary not specified</div>}
                      <div className="text-xs text-gray-400 mt-1">Posted {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "-"}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button onClick={(e) => { e.stopPropagation(); openEdit(job); }} className="text-sm px-3 py-2 rounded-md border">Edit</button>
                      <button onClick={(e) => { e.stopPropagation(); openDelete(job); }} className="text-sm px-3 py-2 rounded-md border text-red-600 hover:bg-red-50">Delete</button>

                      <button onClick={(e) => openApplicants(e, job)} className="text-sm px-3 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700" title="View applicants">Applicants</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ---------- Shared Modal component ---------- */}
      <AnimatePresence>
        {isCreateOpen && (
          <Modal onClose={closeCreate}>
            <h2 className="text-xl font-semibold mb-2">Create new job</h2>
            <JobForm
              form={form}
              handleChange={handleChange}
              formErrors={formErrors}
              jobCategories={jobCategories}
              submitting={submitting}
              onSubmit={handleCreate}
              onCancel={closeCreate}
            />
          </Modal>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEditOpen && (
          <Modal onClose={closeEdit}>
            <h2 className="text-xl font-semibold mb-2">Edit job</h2>
            <JobForm
              form={form}
              handleChange={handleChange}
              formErrors={formErrors}
              jobCategories={jobCategories}
              submitting={submitting}
              onSubmit={handleEdit}
              onCancel={closeEdit}
            />
          </Modal>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isDeleteOpen && selectedJob && (
          <Modal onClose={closeDelete}>
            <div>
              <h3 className="text-lg font-semibold">Delete job</h3>
              <p className="text-sm text-gray-600 mt-2">Are you sure you want to delete <strong>{selectedJob.title}</strong>? This action cannot be undone.</p>
              <div className="mt-4 flex justify-end gap-3">
                <button onClick={closeDelete} className="px-3 py-2 rounded-md border">Cancel</button>
                <button onClick={handleDelete} disabled={submitting} className="px-3 py-2 rounded-md bg-red-600 text-white">{submitting ? "Deleting..." : "Delete"}</button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* ---------- Details Modal ---------- */}
      <AnimatePresence>
        {isDetailsOpen && selectedJob && (
          <Modal onClose={closeDetails}>
            <JobDetails
              job={selectedJob}
              onClose={closeDetails}
              onEdit={() => { closeDetails(); openEdit(selectedJob); }}
              onDelete={() => { closeDetails(); openDelete(selectedJob); }}
              resolveCategoryName={resolveCategoryName}
              submitting={submitting}
            />
          </Modal>
        )}
      </AnimatePresence>

      {/* ---------- Applicants Modal (opens immediately, then loads) ---------- */}
      <AnimatePresence>
        {isApplicantsOpen && selectedJob && (
          <Modal onClose={closeApplicants}>
            <ApplicantsModal
              job={selectedJob}
              applicants={applicants}
              loading={loadApplicants}
              onClose={closeApplicants}
            />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Modal ---------- */
function Modal({ children, onClose }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="relative z-50 max-w-3xl w-full bg-white rounded-2xl shadow-xl p-6">
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ---------- Applicants Modal ---------- */
// (unchanged) keep as before — omitted here for brevity (use your existing implementation)
function ApplicantsModal({ job, applicants = [], loading = false, onClose }) {
  return (
    <div className="max-h-[80vh] overflow-y-auto">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Applicants — {job.title}</h2>
          <div className="text-sm text-gray-500 mt-1">{job.location || "Remote / Not specified"}</div>
        </div>

        <div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-gray-100">
            ✕
          </button>
        </div>
      </div>

      <div className="mt-4">
        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading applicants...</div>
        ) : !applicants || applicants.length === 0 ? (
          <div className="py-8 text-center text-gray-500">No applicants yet for this job.</div>
        ) : (
          <div className="space-y-4">
            {applicants.map((a) => {
              const js = a.jobSeeker || {};
              const appliedAt = a.createdAt ? new Date(a.createdAt).toLocaleString() : "-";
              return (
                <div key={a._id} className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                          {(js.name?.[0] || "U").toUpperCase()}
                        </div>
                        <div>
                          <div className="text-lg font-semibold">{js.name || "Unknown"}</div>
                          <div className="text-sm text-gray-500">{js.email || "No email"} • {js.phone || "No phone"}</div>
                        </div>
                      </div>

                      <div className="mt-3 text-sm text-gray-600">
                        <div><strong>Applied:</strong> {appliedAt}</div>
                        <div className="mt-2"><strong>Status:</strong> <span className="inline-block px-2 py-1 rounded-md bg-gray-100 text-sm">{a.status || "Applied"}</span></div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      {a.resume ? (
                        <a href={a.resume} target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-blue-50 text-blue-700 rounded-md text-sm">View Resume</a>
                      ) : (
                        <button className="px-3 py-2 bg-gray-50 text-gray-500 rounded-md text-sm cursor-not-allowed" disabled>No Resume</button>
                      )}

                      {a.cover_letter ? (
                        <a href={a.cover_letter} target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-indigo-50 text-indigo-700 rounded-md text-sm">View Cover Letter</a>
                      ) : (
                        <button className="px-3 py-2 bg-gray-50 text-gray-500 rounded-md text-sm cursor-not-allowed" disabled>No Cover Letter</button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- JobForm (inline, used for Create & Edit) ---------- */
function JobForm({ form, handleChange, formErrors = {}, jobCategories = [], submitting = false, onSubmit, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label>
          <div className="text-sm text-gray-600 mb-1">Title *</div>
          <input name="title" value={form.title} onChange={handleChange} className="w-full rounded-md border px-3 py-2" required />
          {formErrors.title && <div className="text-xs text-red-500 mt-1">{formErrors.title}</div>}
        </label>

        <label>
          <div className="text-sm text-gray-600 mb-1">Employment Type *</div>
          <select name="employment_type" value={form.employment_type} onChange={handleChange} className="w-full rounded-md border px-3 py-2" required>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Internship</option>
          </select>
          {formErrors.employment_type && <div className="text-xs text-red-500 mt-1">{formErrors.employment_type}</div>}
        </label>

        <label className="sm:col-span-2">
          <div className="text-sm text-gray-600 mb-1">Description</div>
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="w-full rounded-md border px-3 py-2" />
        </label>

        <label>
          <div className="text-sm text-gray-600 mb-1">Location</div>
          <input name="location" value={form.location} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
        </label>

        <label>
          <div className="text-sm text-gray-600 mb-1">Category (name) *</div>
          <select name="category" value={form.category} onChange={handleChange} className="w-full rounded-md border px-3 py-2" required>
            <option value="">Select category</option>
            {jobCategories.map((cat) => <option key={cat._id} value={cat.name}>{cat.name}</option>)}
          </select>
          {formErrors.category && <div className="text-xs text-red-500 mt-1">{formErrors.category}</div>}
        </label>

        <label>
          <div className="text-sm text-gray-600 mb-1">Application Deadline</div>
          <input type="date" name="application_deadline" value={form.application_deadline} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
        </label>

        <label className="sm:col-span-2">
          <div className="text-sm text-gray-600 mb-1">Skills (comma separated)</div>
          <input name="skills_required" value={form.skills_required} onChange={handleChange} className="w-full rounded-md border px-3 py-2" placeholder="e.g. React, Node.js, MongoDB" />
        </label>

        <label>
          <div className="text-sm text-gray-600 mb-1">Salary Min</div>
          <input type="number" name="salary_min" value={form.salary_min} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
        </label>

        <label>
          <div className="text-sm text-gray-600 mb-1">Salary Max</div>
          <input type="number" name="salary_max" value={form.salary_max} onChange={handleChange} className="w-full rounded-md border px-3 py-2" />
          {formErrors.salary_max && <div className="text-xs text-red-500 mt-1">{formErrors.salary_max}</div>}
        </label>

        <label className="sm:col-span-2">
          <div className="text-sm text-gray-600 mb-1">Status</div>
          <select name="status" value={form.status} onChange={handleChange} className="w-full rounded-md border px-3 py-2">
            <option>Open</option>
            <option>Closed</option>
            <option>Draft</option>
          </select>
        </label>
      </div>

      {formErrors.server && <div className="mt-2 text-sm text-red-600">{formErrors.server}</div>}

      <div className="mt-3 flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-md border">Cancel</button>
        <button type="submit" disabled={submitting} className="px-4 py-2 rounded-md bg-blue-600 text-white">{submitting ? "Saving..." : "Save"}</button>
      </div>
    </form>
  );
}

/* ---------- JobDetails component (unchanged) ---------- */
// Reuse your existing JobDetails implementation from earlier code (it already calls resolveCategoryName)
function JobDetails({ job, onClose, onEdit, onDelete, resolveCategoryName, submitting }) {
  const skills = Array.isArray(job.skills_required)
    ? job.skills_required
    : job.skills_required
    ? job.skills_required.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="max-h-[80vh] overflow-y-auto">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">{job.title}</h2>
          <div className="text-sm text-gray-500 mt-1">{job.location || "Remote / Not specified"}</div>
          <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">{resolveCategoryName(job)}</div>
        </div>

        <div className="flex items-start gap-2">
          <button onClick={onClose} className="rounded-full p-2 hover:bg-gray-100">✕</button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl">
        <div>
          <h3 className="text-sm text-gray-500">Description</h3>
          <p className="mt-2 text-gray-700 whitespace-pre-line break-words">
            {job.description || "No description provided."}
          </p>

          <div className="mt-4">
            <h3 className="text-sm text-gray-500">Skills</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.length ? skills.map((s, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-700">{s}</span>
              )) : <div className="text-xs text-gray-400 italic">No skills specified</div>}
            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-sm text-gray-500">Application Deadline</h3>
            <div className="mt-1 text-gray-700">{job.application_deadline ? new Date(job.application_deadline).toLocaleDateString() : "None"}</div>
          </div>
        </div>

        <div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Employment Type</div>
                <div className="font-medium mt-1 text-gray-800">{job.employment_type || "-"}</div>
              </div>

              <div>
                <div className="text-sm text-gray-500">Status</div>
                <div className="font-medium mt-1 text-gray-800">{job.status || "-"}</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-sm text-gray-500">Salary</div>
              <div className="font-medium mt-1 text-gray-800">
                {(job.salary_range?.min || job.salary_range?.max) ? (
                  <>
                    {job.salary_range?.min ? `₹${Number(job.salary_range.min).toLocaleString()}` : ""}{job.salary_range?.min && job.salary_range?.max ? " - " : ""}{job.salary_range?.max ? `₹${Number(job.salary_range.max).toLocaleString()}` : ""}
                  </>
                ) : "Not specified"}
              </div>
            </div>

            <div className="mt-4">
              <div className="text-sm text-gray-500">Posted</div>
              <div className="font-medium mt-1 text-gray-800">{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "-"}</div>
            </div>

            <div className="mt-4">
              <div className="text-sm text-gray-500">Location</div>
              <div className="font-medium mt-1 text-gray-800">{job.location || "-"}</div>
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-3">
            <button onClick={onEdit} className="px-4 py-2 rounded-md border">Edit</button>
            <button onClick={onDelete} disabled={submitting} className="px-4 py-2 rounded-md bg-red-600 text-white">{submitting ? "Processing..." : "Delete"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
