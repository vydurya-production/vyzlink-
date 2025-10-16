import React, { useRef, useState } from "react";

export default function Attachments({ form, setForm, onNext, onPrev, errors }) {
  const fileInputRef = useRef(null);
  const [error, setError] = useState(null);

  const attachments = (form && form.attachments) || {};
  const progress = 86;

  const MAX_SIZE = 5 * 1024 * 1024; // 5MB
  // 🔹 Extend ACCEPTED if images allowed (jpeg, png)
const ACCEPTED = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"];

// 🔹 Reusable file select handler
function handleFileSelect(e, fieldKey) {
  setError(null);
  const file = e.target.files?.[0];
  if (!file) return;

  const nameLower = file.name.toLowerCase();
  const hasValidExt = ACCEPTED.some((ext) => nameLower.endsWith(ext));
  if (!hasValidExt) {
    setError("Invalid file type. Allowed: PDF, Word, JPG, PNG.");
    e.target.value = "";
    return;
  }

  if (file.size > MAX_SIZE) {
    setError("File is too large. Max size 5MB.");
    e.target.value = "";
    return;
  }

  if (typeof setForm === "function") {
    setForm((prev = {}) => ({
      ...prev,
      attachments: {
        ...(prev.attachments || {}),
        [fieldKey]: file,
      },
    }));
  }
}

// 🔹 Reusable remove file
function removeFile(fieldKey, ref) {
  if (ref?.current) {
    ref.current.value = "";
    ref.current.disabled = false;
  }
  setError(null);
  if (typeof setForm === "function") {
    setForm((prev = {}) => ({
      ...prev,
      attachments: {
        ...(prev.attachments || {}),
        [fieldKey]: undefined,
      },
    }));
  }
}


  function formatBytes(bytes) {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  const resumeFile = attachments.resume;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm flex-1 flex flex-col">
      {/* Header + progress */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-1">Find Your Next Job</h2>
        <p className="text-sm text-gray-500 mb-3">Complete the steps to apply for a job.</p>

        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 rounded-full"
            style={{
              width: `${progress}%`,
              backgroundColor: "#0f766e",
            }}
          />
        </div>
        <div className="text-right text-xs text-gray-400 mt-1">{progress}%</div>
      </div>

      {/* Body */}
      <div>
        <h3 className="text-lg font-medium mb-4">Attachments</h3>
        <p className="text-sm text-gray-500 mb-4">Please provide your attachments details.</p>

        {/* Resume upload */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Resume (PDF, DOCX)<span className="text-red-500">*</span>
          </label>

          <div className="flex items-center gap-4">
            {/* file input: disabled when a resume is already selected */}
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED.join(",")}
              onChange={(e) => handleFileSelect(e, "resume")}
              className="hidden"
              id="resume-file-input"
              disabled={Boolean(resumeFile)}
            />


            {/* Hide the Choose File button when a resume is selected */}
            {!resumeFile ? (
              <label
                htmlFor="resume-file-input"
                className="inline-flex items-center px-4 py-2 border rounded-md shadow-sm text-sm cursor-pointer hover:bg-gray-50"
              >
                Choose File
              </label>
            ) : null}

            <div className="text-sm text-gray-600">
              {resumeFile ? (
                <div className="flex items-center gap-3">
                  <div>
                    <div className="font-medium">{resumeFile.name}</div>
                    <div className="text-xs text-gray-500">{formatBytes(resumeFile.size)}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile("resume", fileInputRef)}
                    className="ml-3 text-xs px-2 py-1 border rounded text-gray-600 hover:bg-gray-100"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <span className="text-gray-400">No file chosen</span>
              )}
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-2">Accepted: .pdf, .doc, .docx — Max size: 5 MB</p>
          {errors?.attachments?.resume && <p className="text-sm text-red-600 mt-2">{errors.attachments.resume}</p>}
          {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
        </div>

        {/* Aadhaar Upload */}
        <div className="my-6">
          <h4 className="font-medium mb-3">Aadhaar Card <span className="text-red-500">*</span></h4>

          {/* Aadhaar Front */}
          <label className="block text-sm mb-1">Front Photo <span className="text-red-500">*</span></label>
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={(e) => handleFileSelect(e, "adhar_front")}
            className="mb-3 border"
          />
          {attachments.adhar_front && (
            <div className="text-xs text-gray-600 flex items-center gap-2">
              {attachments.adhar_front.name} ({formatBytes(attachments.adhar_front.size)})
              <button
                type="button"
                onClick={() => removeFile("adhar_front", null)}
                className="px-2 py-1 border rounded text-xs hover:bg-gray-100"
              >
                Remove
              </button>
            </div>
          )}
          {errors?.attachments?.adhar_front && <p className="text-sm text-red-600 mt-2">{errors.attachments.adhar_front}</p>}


          {/* Aadhaar Back */}
          <label className="block text-sm mb-1 mt-3">Back Photo <span className="text-red-500">*</span></label>
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={(e) => handleFileSelect(e, "adhar_back")}
            className="mb-3 border"
          />
          {attachments.adhar_back && (
            <div className="text-xs text-gray-600 flex items-center gap-2">
              {attachments.adhar_back.name} ({formatBytes(attachments.adhar_back.size)})
              <button
                type="button"
                onClick={() => removeFile("adhar_back", null)}
                className="px-2 py-1 border rounded text-xs hover:bg-gray-100"
              >
                Remove
              </button>
            </div>
          )}
          {errors?.attachments?.adhar_back && <p className="text-sm text-red-600 mt-2">{errors.attachments.adhar_back}</p>}
        </div>
        
        

        {/* PAN Upload */}
        <div className="my-6">
          <h4 className="font-medium mb-3">PAN Card</h4>

          {/* PAN Front */}
          <label className="block text-sm mb-1">Front Photo</label>
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={(e) => handleFileSelect(e, "pancard_front")}
            className="mb-3 border"
          />
          {attachments.pancard_front && (
            <div className="text-xs text-gray-600 flex items-center gap-2">
              {attachments.pancard_front.name} ({formatBytes(attachments.pancard_front.size)})
              <button
                type="button"
                onClick={() => removeFile("pancard_front", null)}
                className="px-2 py-1 border rounded text-xs hover:bg-gray-100"
              >
                Remove
              </button>
            </div>
          )}

          {/* PAN Back */}
          <label className="block text-sm mb-1 mt-3">Back Photo</label>
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={(e) => handleFileSelect(e, "pancard_back")}
            className="mb-3 border"
          />
          {attachments.pancard_back && (
            <div className="text-xs text-gray-600 flex items-center gap-2">
              {attachments.pancard_back.name} ({formatBytes(attachments.pancard_back.size)})
              <button
                type="button"
                onClick={() => removeFile("pancard_back", null)}
                className="px-2 py-1 border rounded text-xs hover:bg-gray-100"
              >
                Remove
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer buttons */}
      <div className="flex justify-between items-center mt-auto">
        <button
          type="button"
          onClick={() => onPrev && onPrev()}
          className="px-4 py-2 rounded-md border border-gray-300 text-sm hover:bg-gray-50"
        >
          ‹ Previous
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (!resumeFile || !attachments.adhar_front || !attachments.adhar_back) {
                setError("Resume and Aadhaar front & back are required.");
                return;
              }
              setError(null);
              onNext && onNext();
            }}
            className="px-4 py-2 rounded-md bg-teal-600 text-white text-sm hover:bg-teal-700"
          >
            Next ›
          </button>

        </div>
      </div>
    </div>
  );
}
