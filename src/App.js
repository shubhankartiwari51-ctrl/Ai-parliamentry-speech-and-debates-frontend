// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

// --- NEW ---
// This is the new layout that contains the "Analyze" sub-navbar
import AnalysisLayout from './pages/AnalysisLayout'; 
// --- END NEW ---

import AnalyzeTextPage from './pages/AnalyzeTextPage';
import AnalyzeYouTubePage from './pages/AnalyzeYouTubePage';
import AnalyzeFilePage from './pages/AnalyzeFilePage';
import AnalyzeImagePage from './pages/AnalyzeImagePage';

function App() {
  return (
    <Router>
      {/* The 'main-layout' class has a `::before` pseudo-element 
        (from index.css) that creates the premium background.
      */}
      <div className="flex flex-col min-h-screen text-white main-layout relative z-0">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-12 z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* --- NEW PREMIUM ROUTING --- */}
            {/* This new "Layout Route" wraps all analysis pages.
              It will render the new sub-navbar.
            */}
            <Route path="/analyze" element={<AnalysisLayout />}>
              <Route path="text" element={<AnalyzeTextPage />} />
              <Route path="youtube" element={<AnalyzeYouTubePage />} />
              <Route path="file" element={<AnalyzeFilePage />} />
              <Route path="image" element={<AnalyzeImagePage />} />
            </Route>
            {/* --- END NEW --- */}
            
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;