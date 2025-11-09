// frontend/src/pages/AnalyzeYouTubePage.js
import React, { useState } from 'react';
import axios from 'axios'; // <-- 1. IMPORT AXIOS
import LoadingSpinner from '../components/LoadingSpinner';
import AnalysisDisplay from '../components/AnalysisDisplay';
import { InformationCircleIcon, LightBulbIcon } from '@heroicons/react/24/outline';

// This is the "premium card" for the info section
const InfoCard = ({ title, icon, children }) => (
  <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg border border-gray-700 h-full">
    <div className="flex items-center gap-3 mb-4">
      <div className="text-indigo-400">{icon}</div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
    <div className="text-gray-400 space-y-3">{children}</div>
  </div>
);

export default function AnalyzeYouTubePage() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  // --- 2. GET THE BACKEND URL ---
  const API_URL = process.env.REACT_APP_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      // --- 3. THIS IS THE "STRONG LOGIC" API CALL ---
      const response = await axios.post(`${API_URL}/api/analyze/youtube`, {
        youtubeUrl: url,
      });
      
      // 4. Set the result
      setResult(response.data);
      // --- END OF REAL CODE ---

    } catch (err) {
      // 5. Set a real error
      console.error("Error analyzing YouTube:", err);
      setError(err.response?.data?.error || 'An unknown error occurred. Please try again.');
    }

    setIsLoading(false);
  };

  return (
    // Use a centered, single-column layout with a wider max-width
    <div className="max-w-3xl mx-auto space-y-12">
      
      {/* --- Section 1: The "Hero" Input Form --- */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700"
      >
        <div className="space-y-6">
          <div>
            <label
              htmlFor="youtube-url"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              YouTube URL
            </label>
            <input
              type="url"
              id="youtube-url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600
                         rounded-lg text-white placeholder-gray-400 focus:outline-none
                         focus:ring-2 focus:ring-indigo-500"
              placeholder="https://www.youtube.com/watch?v=..."
              required
            />
          </div>

          {/* Premium Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold
                       py-3 px-4 rounded-lg shadow-md transition duration-300
                       ease-in-out focus:outline-none focus:ring-2
                       focus:ring-indigo-500 focus:ring-opacity-75
                       disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Analyzing...' : 'Analyze Video'}
          </button>
        </div>
      </form>

      {/* --- Section 2: The Info Cards --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InfoCard title="How to Use" icon={<InformationCircleIcon className="h-8 w-8" />}>
          <ol className="list-decimal list-inside space-y-2">
            <li>Find a YouTube video of a parliamentary debate.</li>
            <li>Copy the full URL from your browser's address bar.</li>
            <li>Paste the URL into the box above.</li>
            <li>Click "Analyze Video" and wait for the results. (This may be slow).</li>
          </ol>
        </InfoCard>

        <InfoCard title="What This Tool Does" icon={<LightBulbIcon className="h-8 w-8" />}>
          <p>
            This tool uses a "robust fix" to get the audio, transcribes it with
            **Hugging Face Whisper**, and analyzes it with **Google Gemini**.
          </p>
        </InfoCard>
      </div>

      {/* --- Section 3: The Results --- */}
      <div className="mt-8">
        {isLoading && <LoadingSpinner />}
        {error && (
          <div className="text-red-400 bg-red-900/50 p-4 rounded-lg">
            {error}
          </div>
        )}
        {result && <AnalysisDisplay result={result} />}
      </div>
    </div>
  );
}