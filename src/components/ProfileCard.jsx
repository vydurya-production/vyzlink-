import React from "react";

// ProfileCard.jsx
// Tailwind React component matching the provided design and constrained to max-w-7xl
// Usage: <ProfileCard {...props} />

export default function ProfileCard({
  name = "Althaf A",
  updated = "24 Jul, 2025",
  location = "Kollam, INDIA",
  experience = "Fresher",
  phone = "9037790197",
  email = "althafmuhammed484@example.com",
  progress = 85,
}) {
  // progress circle math
  const radius = 95; // px
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="max-w-7xl w-full mx-auto px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Avatar + Progress */}
          <div className="flex-shrink-0">
            <div className="relative w-40 h-40 md:w-44 md:h-44">
              {/* background placeholder circle */}
              <div className="absolute inset-0 rounded-full bg-gray-100 flex items-center justify-center">
                <svg width="88" height="88" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="44" cy="30" r="16" fill="#EEF2FF" />
                  <rect x="20" y="54" width="48" height="10" rx="5" fill="#EEF2FF" />
                </svg>
              </div>

              {/* progress ring (SVG) */}
              {/* <svg className="absolute -z-0" width={radius * 2} height={radius * 2}>
                <defs>
                  <linearGradient id="g1" x1="0%" x2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                </defs>
                <circle
                  stroke="#E6EEF6"
                  strokeWidth={stroke}
                  fill="transparent"
                  r={normalizedRadius}
                  cx={radius}
                  cy={radius}
                />
                <circle
                  stroke="url(#g1)"
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  strokeDasharray={`${circumference} ${circumference}`}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinejoin="round"
                  fill="transparent"
                  r={normalizedRadius}
                  cx={radius}
                  cy={radius}
                  transform={`rotate(-90 ${radius} ${radius})`}
                />

                {/* small inner white circle to create donut effect */}
                {/* <circle cx={radius} cy={radius} r={normalizedRadius - stroke - 2} fill="white" />
              </svg> */} 

              {/* progress badge */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-white rounded-full px-3 py-1 shadow text-sm font-medium text-green-600">
                {progress}%
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 w-full">
            <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">{name}</h2>
            <p className="text-sm text-slate-500 mt-1">Profile last updated - <span className="font-medium text-slate-700">{updated}</span></p>
            <div className="hidden md:block border-t border-slate-100 mt-6" style={{ width: "100%" }} />
            </div>

            <div className="md:ml-6 md:text-right">

            <div className="md:hidden h-px bg-transparent" />
            <div className="mt-2 md:mt-0 flex flex-col gap-2 text-sm text-slate-700">
                <div className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-slate-400">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 7 7 13 7 13s7-6 7-13c0-3.87-3.13-7-7-7z" stroke="#6B7280" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{location}</span>
                </div>

                <div className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M6 2h8l4 4v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z" stroke="#6B7280" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{experience}</span>
                </div>
            </div>
          </div>

            {/* Divider for desktop */}
            <div className="hidden md:block border-t border-slate-100 my-6" />

            {/* Contact row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92V21a1 1 0 01-1.11 1 19 19 0 01-8.63-3.07 19 19 0 01-6-6A19 19 0 013 3.11 1 1 0 014 2h4.09a1 1 0 01.95.68l1.72 5.16a1 1 0 01-.24 1l-2.12 2.12a13 13 0 006 6l2.12-2.12a1 1 0 011-.24l5.16 1.72a1 1 0 01.68.95z" stroke="#374151" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-medium">{phone}</span>
                <span className="text-green-500 ml-2">✔︎</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-700">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4h16v16H4z" stroke="#374151" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 6l-10 7L2 6" stroke="#374151" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="truncate max-w-[240px]">{email}</span>
                <span className="text-green-500 ml-2">✔︎</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
