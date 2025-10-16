import React, { useState, useEffect } from 'react'
import {Menu} from "lucide-react";
import menuItems from '../constants/menuItems';

import Home from '../components/adminDashboard/Home';
import Recruiters from '../components/adminDashboard/Recruiters';
import JobSeekers from '../components/adminDashboard/JobSeekers';
import Jobs from '../components/adminDashboard/Jobs';
import Notifications from '../components/adminDashboard/Notifications';
import Settings from '../components/adminDashboard/Settings';
import JobCategory from '../components/adminDashboard/JobCategory';

const AdminDashboard = () => {
    const [selectedView, setSelectedView] = useState("Home")
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const handleMenuClick = (name) => {
        setSelectedView(name)
        if (windowWidth < 768) setIsSidebarOpen(false);
    }
  
    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    const renderContent = () => {
    switch (selectedView) {
      case "Home":
        return <Home />;
      case "Recruiters":
            return <Recruiters />;
      case "Job Seekers":
            return <JobSeekers />;
      case "Jobs":
            return <Jobs />;
      case "Job Category":
            return <JobCategory />;
      case "Notifications":
            return <Notifications />;
      case "Settings":
        return <Settings />;
      default:
        return <Home />;
    }
    };
    
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => {
        setWindowWidth(window.innerWidth);
        if (window.innerWidth >= 768) {
            setIsSidebarOpen(true);
        } else {
            setIsSidebarOpen(false);
        }
        };
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
    <div className='flex min-h-screen relative'>
        {/* Sidebar */}
        <aside
        className={`bg-white shadow-lg border-r md:w-80 fixed top-0 left-0 h-screen z-30 transition-all duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:block`}>
            <div className='h-full flex flex-col justify-between'>
                {/*Logo */}
                <div className='bg-gradient-to-r sticky from-blue-200 to-blue-500 text-white py-6 px-6 pl-16 font-bold text-2xl'>
                    VYZLINK
                </div>
                
                {/* Navigation */}
                <nav className='flex-1 overflow-y-auto p-4 space-y-2'>
                    {menuItems.map((item) => (
                        <div key={item.name} onClick={() => handleMenuClick(item.name)}
                        className={`flex items-center gap-4 p-4 rounded-lg text-lg font-semibold text-gray-700
                        hover:bg-blue-100 hover:text-blue-600 cursor-pointer transition
                        ${selectedView === item.name ? "bg-blue-200" : ""}`}>
                            <item.icon size={22} />
                            <span>{item.name}</span>
                        </div>
                    ))}
                </nav>
                
            </div>
        </aside>
        <button
            className="fixed top-5 left-4 z-40 bg-white border md:hidden rounded-md p-2 shadow-md"
            onClick={toggleSidebar}
        >
            <Menu size={24} />
        </button>
        
        {/* Main Content */}
        <main
            className={`transition-all duration-300 flex-1 w-full ease-in-out p-4 mt-12 overflow-x-hidden relative bg-gray-50 
            ${isSidebarOpen && windowWidth >= 768 ? "ml-80" : ""}`}
        >

            {renderContent() }
        </main>
    </div>
    )
}

export default AdminDashboard