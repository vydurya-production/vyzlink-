import React from "react"
import { Download, Trash2 } from "lucide-react";

export default function ResumeSection() {
  return (
    <div className="max-w-7xl mx-auto bg-white rounded-xl shadow p-6 my-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Resume</h2>
        <div className="flex gap-3">
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Download className="w-5 h-5 text-blue-600" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Trash2 className="w-5 h-5 text-red-600" />
          </button>
        </div>
      </div>

      {/* File Info */}
      <div className="text-gray-700 mb-4">
        <p className="font-medium">Althaf_A_Resume.pdf</p>
        <p className="text-sm text-gray-500">Uploaded on Jul 24, 2025</p>
      </div>

      {/* Upload Box */}
      <div className="border border-dashed rounded-lg p-6 text-center">
        <button className="px-4 py-2 border border-blue-500 text-blue-600 rounded-full hover:bg-blue-50 font-medium">
          Update Resume
        </button>
        <p className="mt-2 text-sm text-gray-500">
          Supported Formats: doc, docx, rtf, pdf, upto 2 MB
        </p>
      </div>
    </div>
  );
}
