import React, { useState } from "react";
import { User, Phone, Mail, MapPin, Lock, Linkedin } from "lucide-react";

export default function PersonalInfoCard() {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: "Althaf A",
    email: "althafmuhammed484@gmail.com",
    phone: "9037790197",
    address: "Kollam, INDIA",
    linkedIn: "https://linkedin.com/in/althaf",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setIsEditing(false);
    console.log("Updated Info:", form);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-md p-6 flex items-center gap-6">
        {/* Profile Picture */}
        <div className="relative flex-shrink-0">
          <div className="w-28 h-28 rounded-full border-4 border-green-500 flex items-center justify-center text-gray-400">
            <User size={50} />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
            85%
          </div>
        </div>

        {/* User Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-gray-800">{form.name}</h2>
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-600 hover:text-blue-800"
            >
              ✏️
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 mt-4 text-gray-700">
            <div className="flex items-center gap-2">
              <Mail size={18} className="text-gray-500" />
              <span>{form.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} className="text-gray-500" />
              <span>{form.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-gray-500" />
              <span>{form.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Linkedin size={18} className="text-gray-500" />
              <span>{form.linkedIn}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Popup */}
      {isEditing && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4">Edit Personal Information</h2>

            <div className="space-y-4">
              {["name", "email", "phone", "address", "linkedIn"].map(
                (field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium capitalize mb-1">
                      {field}
                    </label>
                    <input
                      type="text"
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      className="w-full border rounded-lg p-2"
                    />
                  </div>
                )
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
