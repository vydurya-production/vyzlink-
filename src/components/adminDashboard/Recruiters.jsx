import React from 'react'
import useAdminStore from '../../stores/useAdminStore'
import { useState } from 'react';
import { useEffect } from 'react';

import {Trash2, X} from "lucide-react"

const Recruiters = () => {

    const Loader = () => (
    <div className="flex items-center justify-center h-24">
      <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
        <path className="opacity-75" d="M4 12a8 8 0 018-8v8z" fill="currentColor" />
      </svg>
    </div>
  );

  const { getRecruiters, loadRecruiters, recruiters, deleteRecruiter } = useAdminStore();

  const [deletedRecruiter, setDeletedRecruiter] = useState(null);
  
  useEffect(() => {
    getRecruiters()
  }, [])

  return (
    <div className='p-6'>
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">Recruiters</h1>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-gray-800">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">COMPANY NAME</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">EMAIL</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">PHONE</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">INDUSTRY</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">LOCATION</th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide w-40">CREATED AT</th>
                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide w-36">ACTIONS</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {loadRecruiters ? (
                <tr>
                  <td colSpan={8} className="p-8">
                    <Loader />
                  </td>
                </tr>
              ) : recruiters.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">No Recruiters found.</td>
                </tr>
              ) : (
                recruiters.map((b, index) => (
                  <tr key={b?._id ?? index} className="hover:bg-gray-50 transition-colors">
                    
                    <td className="px-6 py-5 align-top">
                      <div className="text-base font-medium text-gray-800">{b?.company_name ?? "Unknown Name"}</div>
                    </td>
                    
                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.email ?? "Unknown Email"}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.phone ?? "Unknown Phone number"}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.industry ?? "Unknown Industry"}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.location ?? "Unknown Location"}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <div className="text-base text-gray-800">{b?.createdAt ?? "-"}</div>
                    </td>

                    <td className="px-6 py-5 text-center align-top">
            
                      <button
                        onClick={() => setDeletedRecruiter(b)}
                        className="p-2 rounded-full hover:bg-gray-100 transition"
                        aria-label="Delete"
                        title="Delete"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
        {deletedRecruiter && (
          <div className="fixed inset-0 z-50 bg-white/30 backdrop-blur-sm flex items-center justify-center px-4">
            <div className="bg-white w-full max-w-md rounded-lg shadow-xl relative overflow-y-auto max-h-[90vh] border border-gray-200">
              <div className="flex justify-between items-center px-6 py-5 bg-gray-300">
                <h3 className="text-2xl font-semibold text-gray-800">Confirm Delete</h3>
                <button onClick={() => setDeletedRecruiter(null)} className="p-1">
                  <X size={24} className="text-gray-600 hover:text-red-500" />
                </button>
              </div>

              <div className="p-6 text-gray-700 text-base">Are you sure you want to delete this Recruiter? This action cannot be undone.</div>

              <div className="flex justify-center gap-4 p-5">
                <button onClick={() => setDeletedRecruiter(null)} className="bg-gray-300 text-gray-800 px-5 py-2.5 rounded hover:bg-gray-400 text-lg font-semibold">Cancel</button>
                <button onClick={() => { if (deletedRecruiter?._id) deleteRecruiter(deletedRecruiter._id); setDeletedRecruiter(null); }} className="bg-red-600 text-white px-5 py-2.5 rounded hover:bg-red-700 text-lg font-semibold">Delete</button>
              </div>
            </div>
          </div>
        )}

    </div>
  )
}

export default Recruiters