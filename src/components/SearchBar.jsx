import React, { useState } from "react";

// SearchBar.jsx
// Responsive React + Tailwind search bar component
// - No "experience" field
// - Controlled inputs for keyword and location
// - onSubmit prop receives form data { keyword, location }

export default function SearchBar({ onSubmit }) {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { keyword: keyword.trim(), location: location.trim() };
    if (typeof onSubmit === "function") onSubmit(data);
    else console.log("Search submitted:", data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-6xl mx-auto p-4"
      aria-label="Search form"
    >
      {/*
        Layout behaviour:
        - Mobile: stacked inputs with full-width search button below (pill container keeps padding but becomes taller)
        - md+: single-row pill with vertical divider and compact inputs
      */}
      <div className="bg-white rounded-2xl shadow-lg ring-1 ring-gray-100 px-3 py-3 flex flex-col md:flex-row items-center gap-3">
        {/* Keyword input */}
        <div className="flex items-center gap-3 flex-1 w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400 ml-1 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1016.65 16.65z" />
          </svg>

          <input
            name="keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="flex-1 bg-transparent placeholder-gray-400 text-gray-700 focus:outline-none text-base sm:text-lg px-1 min-w-0"
            placeholder="Enter keyword / designation / companies"
            aria-label="Keyword, designation or company"
          />
        </div>

        {/* Vertical divider (show on md and up) */}
        <div className="hidden md:block h-6 w-px bg-gray-200" />

        {/* Location input */}
        <div className="flex items-center gap-3 flex-[0.9] min-w-0 w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400 ml-1 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.341A8 8 0 116.66 6.572" />
          </svg>

          <input
            name="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 bg-transparent placeholder-gray-400 text-gray-700 focus:outline-none text-base sm:text-lg px-1 min-w-0"
            placeholder="Enter location"
            aria-label="Location"
          />
        </div>

        {/* On mobile show the search button full width below; on md+ show inline compact button */}
        <div className="w-full md:w-auto">
          <button
            type="submit"
            className="w-full md:w-auto mt-1 md:mt-0 bg-blue-600 text-white rounded-full px-5 py-2 text-sm font-medium shadow-md hover:shadow-lg transition-all duration-150 flex items-center justify-center gap-2"
            aria-label="Search"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </div>
    </form>
  );
}
