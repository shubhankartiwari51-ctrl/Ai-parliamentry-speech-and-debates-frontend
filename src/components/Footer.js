// src/components/Footer.js
import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 mt-16 border-t border-gray-700">
      <div className="container mx-auto px-4 py-8 text-center text-gray-400">
        <p>
          &copy; {year} ParliamentLens AI. Built by Shubhankar Tiwari.
        </p>
        <p className="text-sm">
          A B.Tech Project for Babu Banarasi Das University.
        </p>
      </div>
    </footer>
  );
}