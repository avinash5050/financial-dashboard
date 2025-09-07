"use client"; // <-- This is required for useState and client-side interactivity

import React, { useState } from "react";
import {
  HomeIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  AcademicCapIcon,
  DocumentTextIcon,
  PresentationChartBarIcon,
  AdjustmentsHorizontalIcon,
  XMarkIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";

const menuItems = [
  { name: "CRM", icon: <HomeIcon className="h-5 w-5 mr-1" /> },
  { name: "Utilities", icon: <AdjustmentsHorizontalIcon className="h-5 w-5 mr-1" /> },
  { name: "Insurance", icon: <CurrencyDollarIcon className="h-5 w-5 mr-1" /> },
  { name: "Assets", icon: <ChartBarIcon className="h-5 w-5 mr-1" /> },
  { name: "Mutual", icon: <CurrencyDollarIcon className="h-5 w-5 mr-1" /> },
  { name: "Research", icon: <DocumentTextIcon className="h-5 w-5 mr-1" /> },
  { name: "Transact Online", icon: <CurrencyDollarIcon className="h-5 w-5 mr-1" /> },
  { name: "Goal GPS", icon: <PresentationChartBarIcon className="h-5 w-5 mr-1" /> },
  { name: "Financial Planning", icon: <AcademicCapIcon className="h-5 w-5 mr-1" /> },
  { name: "Wealth Report", icon: <DocumentTextIcon className="h-5 w-5 mr-1" /> },
  { name: "Other", icon: <AdjustmentsHorizontalIcon className="h-5 w-5 mr-1" /> },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-red-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="text-2xl font-bold text-white">FinanceApp</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-2">
            {menuItems.map((item) => (
              <button
                key={item.name}
                className="flex items-center px-3 py-2 rounded-md text-white hover:bg-blue-500 hover:text-white transition-colors duration-200"
              >
                {item.icon}
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-gray-200 focus:outline-none"
            >
              {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-amber-500">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className="flex w-full items-center px-4 py-3 text-white hover:bg-red-400 transition-colors duration-200"
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
