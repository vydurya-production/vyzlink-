import React from "react";

const PersonalInfo = ({ form, setForm, onNext, errors }) => {
  // generic change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow flex-1 flex flex-col">
      {/* Header */}
      <h2 className="text-2xl font-semibold">Find Your Next Job</h2>
      <p className="text-gray-600">Complete the 7 steps to apply for a job.</p>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Personal Information</span>
          <span>14%</span>
        </div>
        <div className="w-full h-1 bg-gray-200 rounded">
          <div
            className="h-1 bg-teal-600 rounded"
            style={{ width: "14%" }}
          ></div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="mt-6 space-y-4">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              placeholder="John"
              className="w-full border rounded px-3 py-2"
            />
            {errors?.personal?.first_name && <p className="text-sm text-red-600 mt-2">{errors.personal.first_name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Middle Name
            </label>
            <input
              type="text"
              name="middle_name"
              value={form.middle_name}
              onChange={handleChange}
              placeholder="Frank"
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Last Name
            </label>
            <input
              type="text"
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              placeholder="Doe"
              className="w-full border rounded px-3 py-2"
            />
          </div>
        </div>
        

        <div className="grid md:grid-cols-2 gap-4">
          
          <div>
            <label className="block text-sm font-medium mb-1">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full border rounded px-3 py-2"
            />
            {errors?.personal?.phone && <p className="text-sm text-red-600 mt-2">{errors.personal.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Alternate Phone Number
            </label>
            <input
              type="text"
              name="alternate_phone"
              value={form.alternate_phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full border rounded px-3 py-2"
            />
          </div>

        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Address <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="123 Street, City"
            className="w-full border rounded px-3 py-2"
          />
          {errors?.personal?.address && <p className="text-sm text-red-600 mt-2">{errors.personal.address}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Pincode <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              placeholder="690525"
              className="w-full border rounded px-3 py-2"
            />
            {errors?.personal?.pincode && <p className="text-sm text-red-600 mt-2">{errors.personal.pincode}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Karunagappally"
              className="w-full border rounded px-3 py-2"
            />
            {errors?.personal?.city && <p className="text-sm text-red-600 mt-2">{errors.personal.city}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              District <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="district"
              value={form.district}
              onChange={handleChange}
              placeholder="690525"
              className="w-full border rounded px-3 py-2"
            />
            {errors?.personal?.district && <p className="text-sm text-red-600 mt-2">{errors.personal.district}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              State <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="state"
              value={form.state}
              onChange={handleChange}
              placeholder="Kerala"
              className="w-full border rounded px-3 py-2"
            />
            {errors?.personal?.state && <p className="text-sm text-red-600 mt-2">{errors.personal.state}</p>}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Adhar Number <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="adhar_no"
              value={form.adhar_no}
              onChange={handleChange}
              placeholder="1234 5678 9012"
              className="w-full border rounded px-3 py-2"
            />
            {errors?.personal?.adhar_no && <p className="text-sm text-red-600 mt-2">{errors.personal.adhar_no}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Pancard Number
            </label>
            <input
              type="text"
              name="pancard_no"
              value={form.pancard_no}
              onChange={handleChange}
              placeholder="AD563D568HFHb"
              className="w-full border rounded px-3 py-2"
            />
          </div>
        </div>

        
        <div>
          <label className="block text-sm font-medium mb-1">LinkedIn/Social Media</label>
          <input
            type="url"
            name="linkedInOrSocialMedia"
            value={form.linkedInOrSocialMedia}
            onChange={handleChange}
            placeholder="https://linkedin.com/in/username"
            className="w-full border rounded px-3 py-2"
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-auto">
        <span></span>
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};

export default PersonalInfo;
