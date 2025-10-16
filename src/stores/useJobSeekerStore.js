import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

const useJobSeekerStore = create((set, get) => ({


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

  createProfile: async (form) => {
    try {
      const formData = new FormData();

      // ✅ Append basic fields
      formData.append("first_name", form.first_name);
      formData.append("middle_name", form.middle_name);
      formData.append("last_name", form.last_name);
      formData.append("email", form.email);
      formData.append("password", form.password); // only if required
      formData.append("phone", form.phone);
      formData.append("alternate_phone", form.alternate_phone);
      formData.append("address", form.address);
      formData.append("pincode", form.pincode);
      formData.append("city", form.city);
      formData.append("district", form.district);
      formData.append("state", form.state);
      formData.append("adhar_no", form.adhar_no);
      formData.append("pancard_no", form.pancard_no);
      formData.append("linkedInOrSocialMedia", form.linkedIn);
      formData.append("highest_education", form.highest_education);
      formData.append("experience", form.experience);

      // ✅ Append arrays/objects as JSON
      formData.append("education", JSON.stringify(form.education || []));
      formData.append("work_experience", JSON.stringify(form.work_experience || []));
      formData.append("skills_and_qualifications", JSON.stringify(form.skills_and_qualifications || []));
      formData.append("job_preferences", JSON.stringify(form.job_preferences || []));

      // ✅ Append file attachments
      if (form.attachments?.resume) {
        formData.append("resume", form.attachments.resume);
      }
      if (form.attachments?.adhar_front) {
        formData.append("adhar_front", form.attachments.adhar_front);
      }
      if (form.attachments?.adhar_back) {
        formData.append("adhar_back", form.attachments.adhar_back);
      }
      if (form.attachments?.pancard_front) {
        formData.append("pancard_front", form.attachments.pancard_front);
      }
      if (form.attachments?.pancard_back) {
        formData.append("pancard_back", form.attachments.pancard_back);
      }

      // ✅ Send request
      const res = await axiosInstance.post("/job-seekers/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Application submitted successfully");
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to create profile");
      throw error;
    }
  },

}))

export default useJobSeekerStore