import React from "react";

// Naukri-like responsive navbar component using Tailwind
// Default export a single React component that can be dropped into any app.
// - No external icon library required (SVGs inlined)
// - Tailwind classes used for layout and styling
// Props:
//   onSearch(q) - optional callback when search submitted
//   compact - optional boolean to show compact (mobile) layout

export default function Navbar({ compact = false }) {
  const [query, setQuery] = React.useState("");

  function submit(e) {
    e.preventDefault();
    
  }

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center gap-6">
          {/* LEFT: logo + primary nav (hidden on small screens) */}
          <div className="flex items-center gap-4">
            <a href="#" className="flex items-center gap-3">
              {/* Logo mark */}
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 12c1-4 6-6 9-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="0" fill="transparent" />
                </svg>
              </div>

              {/* Brand text */}
              <span className="hidden sm:inline-block text-2xl font-semibold text-blue-600 tracking-tight">VYZLINK</span>
            </a>
          </div>


          <div className="px-4 flex items-center justify-between flex-1">
            <nav className="hidden md:flex items-center gap-6 text-lg text-slate-700">
              <a href="/">Jobs</a>
              <a href="/applications">Applications</a>
              <a href="#">Services </a>
            </nav>
            {/* <form onSubmit={submit} className="flex justify-center">
              <div className="w-full max-w-2xl">
                <div className="relative">
                  {/* Search icon */}
                  {/* <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 21l-4.35-4.35" stroke="#1f2937" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="11" cy="11" r="5" stroke="#1f2937" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  <input
                    aria-label="Search jobs"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search jobs here"
                    className="w-full rounded-full border border-gray-200 px-12 py-3 text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 shadow-sm"
                  />

                  <button
                    type="submit"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 shadow-md"
                    aria-label="Search"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 21l-4.35-4.35" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="11" cy="11" r="5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </form> */}
            
            <div className="flex gap-5">
                <button aria-label="Notifications" className="relative p-2 rounded-full hover:bg-slate-50">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h11z" stroke="#374151" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13.73 21a2 2 0 01-3.46 0" stroke="#374151" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold leading-none text-white bg-red-500 rounded-full">5</span>
                </button>

                {/* Hamburger / menu for mobile */}
                <button aria-label="Menu" className="p-2 rounded-full hover:bg-slate-50 md:hidden">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 6h16M4 12h16M4 18h16" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                {/* Profile avatar */}
                <div className="relative">
                    <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                        {/* placeholder avatar */}
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" stroke="#374151" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M4 20a8 8 0 0116 0" stroke="#374151" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
            
          </div>

        </div>
      </div>
    </header>
  );
}
