import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

const useRecruiterStore = create((set, get) => ({
  jobs: [],
  loadJobs: false,

  applications: [],
  loadApplications: false,

  getJobs: async () => {
    set({ loadJobs: true });
    try {
      const res = await axiosInstance.get("/recruiters/jobs");
      set({ jobs: res.data.jobs ?? [] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch jobs");
      set({ jobs: [] });
    } finally {
      set({ loadJobs: false });
    }
  },

  createJob: async (form) => {
    try {
      await axiosInstance.post("/recruiters/jobs", form);
      await get().getJobs();
      toast.success("Job created successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create Job");
    }
  },

  updateJob: async (id, form) => {
    try {
      await axiosInstance.put(`/recruiters/jobs/${id}`, form);
      await get().getJobs();
      toast.success("Job updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update Job");
    }
  },

  deleteJob: async (id) => {
    try {
      await axiosInstance.delete(`/recruiters/jobs/${id}`);
      await get().getJobs();
      toast.success("Job deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete Job");
    }
  },

  // simplified getApplications (no pagination)
 getApplicants: async (jobId) => {
    set({ loadApplicants: true });
    try {
      const res = await axiosInstance.get(`/recruiters/jobs/${jobId}/applicants`);
      set({ applicants: res.data.applicants ?? [] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch applicants");
      set({ applicants: [] });
    } finally {
      set({ loadApplicants: false });
    }
  },
}));

export default useRecruiterStore;
