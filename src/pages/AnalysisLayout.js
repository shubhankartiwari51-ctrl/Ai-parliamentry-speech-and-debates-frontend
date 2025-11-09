// src/pages/AnalysisLayout.js
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  DocumentTextIcon,
  VideoCameraIcon,
  FilmIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';

// This is the new, "strong responsive" sub-navbar
const SubNavbar = () => {
  const links = [
    { name: 'Analyze Text', href: '/analyze/text', icon: DocumentTextIcon },
    { name: 'Analyze YouTube', href: '/analyze/youtube', icon: VideoCameraIcon },
    { name: 'Analyze File', href: '/analyze/file', icon: FilmIcon },
    { name: 'Scan Article', href: '/analyze/image', icon: PhotoIcon },
  ];

  const activeClass = 'bg-gray-700 text-white';
  const inactiveClass = 'text-gray-400 hover:bg-gray-800 hover:text-white';

  return (
    // This container scrolls horizontally *only* on small screens
    <nav className="mb-8 overflow-x-auto">
      <div
        className="
          flex 
          flex-row   /* Be horizontal by default */
          md:flex-row /* Stay horizontal on medium screens */
          space-x-2   /* Add space between items */
          md:space-x-2 
          bg-gray-900/50 backdrop-blur-sm border border-gray-700 
          rounded-lg p-2 shadow-lg
          min-w-max /* Ensure it doesn't wrap awkwardly */
          md:min-w-0"
      >
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.href}
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive ? activeClass : inactiveClass
              }`
            }
          >
            <link.icon className="h-5 w-5" />
            {/* On small screens, hide the text (md:block) */}
            <span className="hidden md:block">{link.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

// This is the main layout component
export default function AnalysisLayout() {
  return (
    <div>
      {/* This renders the new "premium" responsive sub-navbar */}
      <SubNavbar />

      {/* This <Outlet> is where your pages will be rendered. */}
      <Outlet />
    </div>
  );
};