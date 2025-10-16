import { CalendarDays, Users, Briefcase } from "lucide-react";
import React, { useEffect } from "react";
import useAdminStore from "../../stores/useAdminStore";

export default function Home() {
  const { counts, getCounts, loadCounts } = useAdminStore();

  useEffect(() => {
    getCounts();
  }, [getCounts]);

  const stats = [
    {
      title: "Total Recruiters",
      value: counts.recruiters,
      icon: <Users className="text-blue-500 w-7 h-7" />,
      bg: "bg-blue-100",
    },
    {
      title: "Total Job Seekers",
      value: counts.jobSeekers,
      icon: <Users className="text-purple-500 w-7 h-7" />,
      bg: "bg-purple-100",
    },
    {
      title: "Total Jobs",
      value: counts.jobs,
      icon: <Briefcase className="text-green-500 w-7 h-7" />,
      bg: "bg-green-100",
    },
  ];

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold mb-6">Home Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`flex items-center gap-4 p-4 sm:p-6 rounded-xl shadow-md transition-all duration-300 transform hover:scale-105 hover:shadow-xl cursor-pointer ${stat.bg}`}
          >
            <div className="p-3 bg-white rounded-full shadow-sm">{stat.icon}</div>
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-lg sm:text-2xl font-bold text-gray-900">
                {loadCounts ? "Loading..." : stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
