// src/pages/LoginPage.jsx
import React, { useState } from "react";
import useAuthStore from "../stores/useAuthStore";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuthStore();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    const e = {};
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) e.email = "Enter a valid email.";
    if (formData.password.trim().length < 6) e.password = "Minimum 6 characters.";
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setErrors({});
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length !== 0) return;

    try {
      setSubmitting(true);
      // assume login returns a promise
      await login({ email: formData.email, password: formData.password, remember: formData.remember });
      // if login successful, store or redirect happens inside login() in your store
    } catch (err) {
      // normalize error message
      const msg = err?.response?.data?.message || err?.message || "Login failed";
      setErrors({ submit: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white p-6">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* LEFT - Visual / marketing */}
        <aside className="hidden md:flex flex-col justify-center items-start rounded-2xl p-8 bg-gradient-to-br from-teal-600 to-cyan-500 text-white shadow-xl overflow-hidden">
          <div className="w-full max-w-sm">
            {/* Decorative SVG */}
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-white">
                VYZLINK
              </h1>
            </div>


            <h2 className="text-3xl font-bold leading-tight mb-2">Welcome back</h2>
            <p className="text-white/90 mb-6">Sign in to access your dashboard, manage applications</p>

            <div className="mt-6 text-sm text-white/90">
              <strong>New here?</strong> Create an account to get personalized job recommendations.
            </div>
          </div>

          {/* subtle pattern */}
          <div className="absolute -right-10 -bottom-10 opacity-10">
            <svg width="220" height="220" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="100" fill="white" />
            </svg>
          </div>
        </aside>

        {/* RIGHT - Form */}
        <main className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">Welcome back</h1>
            <p className="text-sm text-slate-500 mt-1">Sign in to your account</p>

            <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email ID <span className="text-red-500">*</span></label>
                <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${errors.email ? "border-red-300" : "border-gray-200"}`}>
                  <Mail size={18} className="text-slate-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="flex-1 bg-transparent outline-none text-base"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                </div>
                {errors.email && <p id="email-error" className="text-sm text-red-500 mt-2">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">Password <span className="text-red-500">*</span></label>
                <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${errors.password ? "border-red-300" : "border-gray-200"}`}>
                  <Lock size={18} className="text-slate-400" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="flex-1 bg-transparent outline-none text-base"
                    autoComplete="current-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPassword((s) => !s)}
                    className="p-1 rounded text-slate-600 hover:bg-slate-100"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p id="password-error" className="text-sm text-red-500 mt-2">{errors.password}</p>}
              </div>

              {/* Remember / Forgot */}
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <span className="text-slate-600">Remember me</span>
                </label>
                <a href="/forgot-password" className="text-sm text-indigo-600 hover:underline">Forgot password?</a>
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full rounded-3xl py-3 text-lg font-semibold transition ${
                    submitting ? "bg-gray-400 cursor-not-allowed text-white" : "bg-gradient-to-r from-indigo-600 to-sky-500 text-white hover:shadow-lg"
                  }`}
                >
                  {submitting ? "Signing in..." : "Sign in"}
                </button>

                {/* server errors */}
                {errors.submit && <p className="text-sm text-red-500 mt-3 text-center">{errors.submit}</p>}
              </div>
            </form>

            <div className="text-sm text-center text-slate-500 mt-6">
              Don’t have an account?{" "}
              <a href="/register" className="text-indigo-600 font-medium hover:underline">Create one</a>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
