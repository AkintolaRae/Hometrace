import React from "react";
import searchIcon from "../assets/uil_search.png";
import profileIcon from "../assets/iconamoon_profile-fill.png";
import arrowIcon from "../assets/weui_arrow-outlined.png";
import menuIcon from "../assets/majesticons_menu.png";
import { Link } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../pages/sidebar.jsx";
import ChartAreaDefault from "../pages/AdminChart.jsx";
import HeroDashboard from "../pages/heroDashboard.jsx";
import HeroRecent from "../pages/heroRecent.jsx";
import homtraceLogo from "../assets/HOMEtrace logo S1 1.svg";

const AdminDashBoard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <section className="h-auto bg-[#FAFAFA]">
      <nav className="flex justify-between items-center bg-white p-2 md:p-3 md:shadow-md md:pl-12 md:pr-12 w-full">
        <ul className="hidden md:flex lg:flex">
          <span className="flex items-center gap-2">
            <img src={homtraceLogo} alt="" />
            <h1 className="text-[14px] text-black font-extrabold">HomeTrace</h1>
          </span>
        </ul>
        <ul className="hidden">
          <div className="flex gap-2 border border-gray-300 p-2 w-[32rem]">
            <img src={searchIcon} alt="" className="w-6 h-6 fill-black" />
            <input
              type="search"
              placeholder="Search for location and properties"
              className="border-none outline-none w-full"
            />
          </div>
        </ul>
        <ul className="hidden md:block lg:block">
          <div className="flex items-center gap-2">
            <span className="p-1 bg-[#2C1669] rounded-full flex items-center justify-center">
              <img src={profileIcon} alt="" className="w-6 h-6 object-cover" />
            </span>
            <p>Richard Ale</p>
            <img src={arrowIcon} alt="" />
          </div>
        </ul>
        <ul className="md:hidden lg:hidden">
          <p className="text-[22px] font-semibold">Welcome Back!</p>
          <p className="text-[11px] opacity-65">
            Here’s what’s happening on Hometrace right now
          </p>
        </ul>
        <ul className="md:hidden lg:hiddden">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2">
            <img src={menuIcon} alt="Menu" className="w-8 h-8" />
          </button>
        </ul>
      </nav>
      <div className="flex gap-10">
        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`
            fixed top-0 left-0 h-auto bg-white z-50
            transform transition-transform duration-300 ease-in-out
            w-[75%] md:w-[300px] lg:w-[300px]
            md:relative md:transform-none md:block
            ${
              isSidebarOpen
                ? "translate-x-0"
                : "-translate-x-full md:translate-x-0"
            }
          `}
        >
          <Sidebar onClose={() => setIsSidebarOpen(false)} />
        </div>
        <div className="w-full">
          <HeroDashboard />
          <div className="px-6 py-4">
            <ChartAreaDefault />
          </div>
          <HeroRecent />
        </div>
      </div>
    </section>
  );
};

export default AdminDashBoard;
