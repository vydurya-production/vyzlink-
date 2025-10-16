// src/stores/useJobStore.js
import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

const useJobStore = create((set, get) => ({
  jobCategories: [],

  getJobCategories: async () => {
    try {
      const res = await axiosInstance.get("/jobs/job-categories");
      set({ jobCategories: res.data.jobCategories ?? [] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch job categories");
      set({ jobCategories: [] });
    }
  },

}));

export default useJobStore;
