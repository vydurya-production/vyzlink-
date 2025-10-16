// src/pages/RecruiterRegister.jsx
import React, { useState } from "react";
import useAuthStore from "../stores/useAuthStore";

const initialForm = {
  // Step 1 - personal / account
  name: "",
  email: "",
  phone: "",
  password: "",
  adhar_no: "",
  pancard_no: "",

  // Step 2 - account type + company fields (if any)
  account_type: "individual", // "individual" or "company"
  company_name: "",
  gst_number: "",
  company_address: "",
  company_pincode: "",
  company_city: "",
  company_district: "",
  company_state: "",
};



export default function RecruiterRegister({ onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const {signup} = useAuthStore()  
    
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined })); // clear field error on change
  };

  // Basic validators (adjust rules to your needs)
  // ✅ Step 1 validation (basic recruiter info)
const validateStep1 = () => {
  const e = {};

  // Name
  if (!form.name.trim()) e.name = "Full name is required.";

  // Email
  if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    e.email = "Please enter a valid email address.";
  }

  // Password (min 6 chars)
  if (!form.password.trim() || form.password.trim().length < 6) {
    e.password = "Password must be at least 6 characters.";
  }

  // Phone (10-digit only, as per schema)
  if (!/^[0-9]{10}$/.test(form.phone)) {
    e.phone = "Please enter a valid 10-digit phone number.";
  }

  // Aadhaar (12-digit number)
  if (form.adhar_no && !/^\d{12}$/.test(form.adhar_no)) {
    e.adhar_no = "Aadhaar number must be exactly 12 digits.";
  }

  // PAN (ABCDE1234F format)
  if (form.pancard_no && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pancard_no)) {
    e.pancard_no = "Enter a valid PAN (e.g. ABCDE1234F).";
  }

  return e;
};

// ✅ Step 2 validation (company-specific fields)
const validateStep2 = () => {
  const e = {};

  if (form.account_type === "company") {
    if (!form.company_name.trim())
      e.company_name = "Company name is required.";

    if (!form.gst_number.trim())
      e.gst_number = "GST number is required.";
    else if (!/^[0-9A-Z]{15}$/.test(form.gst_number))
      e.gst_number = "GSTIN must be 15 characters (alphanumeric).";

    if (!form.company_address.trim())
      e.company_address = "Company address is required.";

    if (!/^\d{6}$/.test(form.company_pincode))
      e.company_pincode = "Please enter a valid 6-digit pincode.";

    if (!form.company_city.trim())
      e.company_city = "City is required.";

    if (!form.company_district.trim())
      e.company_district = "District is required.";

    if (!form.company_state.trim())
      e.company_state = "State is required.";
  }

  return e;
};


  const handleContinue = (ev) => {
    ev?.preventDefault?.();
    const e = validateStep1();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setStep(2);
    } else {
      // focus first error field optionally
      const firstKey = Object.keys(e)[0];
      const el = document.querySelector(`[name="${firstKey}"]`);
      if (el) el.focus();
    }
  };

  const handleBack = () => {
    setStep(1);
    setSuccess(null);
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validateStep2();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const firstKey = Object.keys(e)[0];
      const el = document.querySelector(`[name="${firstKey}"]`);
      if (el) el.focus();
      return;
    }

    try {
      setSubmitting(true);
      setSuccess(null);

    
      await signup(form)

      setSuccess("Registration data prepared — check console or send to server.");
      // Optionally reset the form or navigate
      // setForm(initialForm);
    } catch (err) {
      console.error(err);
      setErrors({ submit: err?.message || "Failed to submit" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 md:p-10">
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Recruiter Sign Up</h1>
          <p className="text-sm text-slate-500 mb-6">Create your recruiter account to post jobs and manage applicants.</p>

          <form onSubmit={step === 1 ? handleContinue : handleSubmit} className="space-y-6">
            {step === 1 && (
              <>
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Full name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${
                      errors.name ? "border-red-400" : "border-gray-200"
                    }`}
                    placeholder="Your full name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Email + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Email</label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.email ? "border-red-400" : "border-gray-200"}`}
                      placeholder="you@example.com"
                      type="email"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700">Phone</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.phone ? "border-red-400" : "border-gray-200"}`}
                      placeholder="+919876543210"
                      type="tel"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Password</label>
                  <input
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.password ? "border-red-400" : "border-gray-200"}`}
                    type="password"
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                  />
                  {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                </div>

                {/* Aadhaar + PAN */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Aadhaar number</label>
                    <input
                      name="adhar_no"
                      value={form.adhar_no}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.adhar_no ? "border-red-400" : "border-gray-200"}`}
                      placeholder="123412341234"
                    />
                    {errors.adhar_no && <p className="text-red-500 text-sm mt-1">{errors.adhar_no}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700">PAN number</label>
                    <input
                      name="pancard_no"
                      value={form.pancard_no}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.pancard_no ? "border-red-400" : "border-gray-200"}`}
                      placeholder="ABCDE1234F"
                    />
                    {errors.pancard_no && <p className="text-red-500 text-sm mt-1">{errors.pancard_no}</p>}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 mt-2">
                  <button
                    type="button"
                    onClick={() => { setForm(initialForm); setErrors({}); }}
                    className="px-4 py-2 rounded-lg border text-sm hover:bg-gray-50"
                  >
                    Reset
                  </button>

                  <button
                    type="submit"
                    className="ml-auto px-6 py-2 rounded-lg bg-teal-600 text-white font-medium hover:bg-teal-700"
                  >
                    Continue →
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Account type</label>
                  <div className="mt-2 flex gap-6">
                    <label className="inline-flex items-center gap-2">
                      <input
                        type="radio"
                        name="account_type"
                        value="individual"
                        checked={form.account_type === "individual"}
                        onChange={handleChange}
                      />
                      <span>Individual</span>
                    </label>

                    <label className="inline-flex items-center gap-2">
                      <input
                        type="radio"
                        name="account_type"
                        value="company"
                        checked={form.account_type === "company"}
                        onChange={handleChange}
                      />
                      <span>Company</span>
                    </label>
                  </div>
                </div>

                {form.account_type === "company" && (
                  <>
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-slate-700">Company name</label>
                      <input
                        name="company_name"
                        value={form.company_name}
                        onChange={handleChange}
                        className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.company_name ? "border-red-400" : "border-gray-200"}`}
                        placeholder="Company Pvt Ltd"
                      />
                      {errors.company_name && <p className="text-red-500 text-sm mt-1">{errors.company_name}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700">GST number</label>
                        <input
                          name="gst_number"
                          value={form.gst_number}
                          onChange={handleChange}
                          className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.gst_number ? "border-red-400" : "border-gray-200"}`}
                          placeholder="22AAAAA0000A1Z5"
                        />
                        {errors.gst_number && <p className="text-red-500 text-sm mt-1">{errors.gst_number}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700">Pincode</label>
                        <input
                          name="company_pincode"
                          value={form.company_pincode}
                          onChange={handleChange}
                          className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.company_pincode ? "border-red-400" : "border-gray-200"}`}
                          placeholder="PIN"
                        />
                        {errors.company_pincode && <p className="text-red-500 text-sm mt-1">{errors.company_pincode}</p>}
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-slate-700">Company address</label>
                      <textarea
                        name="company_address"
                        value={form.company_address}
                        onChange={handleChange}
                        className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.company_address ? "border-red-400" : "border-gray-200"}`}
                        placeholder="Street, area, building..."
                        rows={3}
                      />
                      {errors.company_address && <p className="text-red-500 text-sm mt-1">{errors.company_address}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700">City</label>
                        <input name="company_city" value={form.company_city} onChange={handleChange} className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.company_city ? "border-red-400" : "border-gray-200"}`} />
                        {errors.company_city && <p className="text-red-500 text-sm mt-1">{errors.company_city}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700">District</label>
                        <input name="company_district" value={form.company_district} onChange={handleChange} className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.company_district ? "border-red-400" : "border-gray-200"}`} />
                        {errors.company_district && <p className="text-red-500 text-sm mt-1">{errors.company_district}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700">State</label>
                        <input name="company_state" value={form.company_state} onChange={handleChange} className={`mt-1 block w-full rounded-lg border px-3 py-2 text-sm ${errors.company_state ? "border-red-400" : "border-gray-200"}`} />
                        {errors.company_state && <p className="text-red-500 text-sm mt-1">{errors.company_state}</p>}
                      </div>
                    </div>
                  </>
                )}

                <div className="flex items-center gap-4 mt-6">
                  <button type="button" onClick={handleBack} className="px-4 py-2 rounded-lg border text-sm hover:bg-gray-50">
                    ← Back
                  </button>

                  <button type="submit" disabled={submitting} className="ml-auto px-6 py-2 rounded-lg bg-teal-600 text-white font-medium hover:bg-teal-700">
                    {submitting ? "Submitting..." : "Submit"}
                  </button>
                </div>

                {errors.submit && <p className="text-red-500 text-sm mt-3">{errors.submit}</p>}
              </>
            )}
          </form>

          {success && <div className="mt-4 text-sm text-green-600">{success}</div>}
        </div>
      </div>
    </div>
  );
}
