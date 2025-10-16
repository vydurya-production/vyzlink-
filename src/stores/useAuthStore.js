import { create } from "zustand";
import toast from "react-hot-toast"
import { axiosInstance } from "../lib/axios";


const useAuthStore = create((set, get) => ({
    user: null,
    role: null,
    loading: false,

    signup: async (formData) => {
        set({loading: true})
        try {
            const res = await axiosInstance.post("/recruiters/register", formData);
            set({user: res.data.user})
            toast.success("Account created successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            set({loading: false})
        }
    },

    login: async (formData) => {
        set({loading: true})
        try {
            const res = await axiosInstance.post("/auth/login", formData);
            set({user: res.data.user})
            toast.success("Login successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            set({loading: false})
        }
    },

    loadingAuth: false,

    checkAuth: async () => {
        set({loadingAuth: true})
        try {
            const res = await axiosInstance.get("./auth/me");
            set({ user: res.data.user })
            set({ role: res.data.role });
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            set({loadingAuth: false})
        }
    },

    logout: async () => {
        try {
            await axiosInstance.post("/auth/logout");
            toast.success("Logout successful")
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    }
}))

export default useAuthStore;