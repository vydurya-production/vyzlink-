import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

const useAdminStore = create((set, get) => ({
    loadRecruiter: false,
    recruiters: [],

    getRecruiters: async () => {
    set({ loadRecruiter: true });
    try {
        const res = await axiosInstance.get("/admin/recruiters");
        set({ recruiters: res.data.recruiters ?? [] });
    } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch recruiters");
        set({ recruiters: [] });
    } finally {
        set({ loadRecruiter: false });
    }
    },
  
    deleteRecruiter: async (id) => {
        try {
            console.log(id)
            await axiosInstance.delete(`/admin/recruiters/${id}`);
            set((state) => ({
                recruiters: state.recruiters.filter((b) => b._id !== id),
            }));
            toast.success("Recruiter deleted successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete Recruiter");
        }
    },
  
  
  

    loadJobSeekers: false,
    jobSeekers: [],

    getJobSeekers: async () => {
    set({ loadJobSeekers: true });
    try {
      const res = await axiosInstance.get("/admin/jobseekers");
      set({ jobSeekers: res.data.jobseekers ?? [] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch jobSeekers");
      set({ jobSeekers: [] });
    } finally {
      set({ loadJobSeekers: false });
    }
    },

    deleteJobSeeker: async (id) => {
        try {
            await axiosInstance.delete(`/admin/jobseekers/${id}`);
            set((state) => ({
                jobSeekers: state.jobSeekers.filter((b) => b._id !== id),
            }));
            toast.success("Job Seeker deleted successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete Job Seekers");
        }
    },





    loadJobs: false,
    jobs: [],

    getJobs: async () => {
        set({ loadJobs: true });
        try {
            const res = await axiosInstance.get("/admin/jobs");
           
            set({ jobs: res.data.jobs ?? [] });
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch jobs");
            set({ jobs: [] });
        } finally {
            set({ loadJobs: false });
        }
    },

    deleteJob: async (id) => {
        try {
            await axiosInstance.delete(`/admin/jobs/${id}`);
            set((state) => ({
                jobs: state.jobs.filter((b) => b._id !== id),
            }));
            toast.success("Job deleted successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete Job");
        }
    },




    loadJobCategories: false,
    jobCategories: [],

    getJobCategories: async () => {
    set({ loadJobCategories: true });
    try {
      const res = await axiosInstance.get("/admin/job-categories");
      set({ jobCategories: res.data.jobCategories ?? [] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch job categories");
      set({ jobCategories: [] });
    } finally {
      set({ loadJobCategories: false });
    }
    },

    deleteJobCategory: async (id) => {
        try {
            await axiosInstance.delete(`/admin/job-categories/${id}`);
            set((state) => ({
                jobCategories: state.jobCategories.filter((b) => b._id !== id),
            }));
            toast.success("Job Category deleted successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete Job Category");
        }
    },

    createJobCategory: async (name) => {
        try {
            await axiosInstance.post("/admin/job-categories", {name});
            get().getJobCategories()
            toast.success("Job Category created successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create Job Category");
        }
    },


    

    notifications: [],
    loadNotifications: false,

    getNotifications: async () => {
        set({ loadNotifications: true });
        try {
            const res = await axiosInstance.get("/admin/notifications");
            set({ notifications: res.data.notifications, loadNotifications: false });
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to load notifications");
            set({ loadNotifications: false });
        } finally {
            set({loadNotifications: false})
        }
    },

    createNotification: async (message) => {
        try {
            const res = await axiosInstance.post('/admin/notifications', { message });
            await get().getNotifications();
            
            toast.success("Notification created successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create Notification");
        }
    },

    deleteNotification: async (id) => {
        try {
            const res = await axiosInstance.delete(`/admin/notifications/${id}`);
            set((state) => ({
                notifications: state.notifications.filter(notification => notification._id !== id)
            }))
            toast.success("Notification Deleted Successfully")
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to Delete Notification");
        }
    },


    counts: { recruiters: 0, jobSeekers: 0, jobs: 0 },
    loadCounts: false,

    getCounts: async () => {
        set({ loadCounts: true });
        try {
        const res = await axiosInstance.get("/admin/counts");
        set({ counts: res.data.counts });
        } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch counts");
        } finally {
        set({ loadCounts: false });
        }
    },

}));

export default useAdminStore;
