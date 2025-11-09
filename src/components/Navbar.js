// src/components/Navbar.js
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CpuChipIcon } from '@heroicons/react/24/solid';

export default function Navbar() {
  const activeLink = "text-indigo-400 font-medium";
  const inactiveLink = "text-gray-300 hover:text-indigo-400";

  return (
    <nav className="bg-gray-800/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-2 text-white">
            <CpuChipIcon className="h-8 w-8 text-indigo-400" />
            
            {/* On mobile, we hide the text logo to save space */}
            <span className="hidden sm:block text-xl font-bold">ParliamentLens AI</span>
          </Link>

          {/* Links - THE FIX:
            - I removed 'hidden md:flex'
            - It's now 'flex' so it's always visible.
            - The parent 'justify-between' pushes it to the right.
          */}
          <div className="flex items-center space-x-4">
            <NavLink
              to="/"
              // The 'end' prop ensures it's only active on the exact home page
              end 
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium ${isActive ? activeLink : inactiveLink}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium ${isActive ? activeLink : inactiveLink}`
              }
            >
              About
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}