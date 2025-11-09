// frontend/src/pages/AnalyzeFilePage.js
import React, { useState } from 'react';
import axios from 'axios'; // <-- 1. IMPORT AXIOS
import LoadingSpinner from '../components/LoadingSpinner';
import AnalysisDisplay from '../components/AnalysisDisplay';
import { InformationCircleIcon, LightBulbIcon } from '@heroicons/react/24/outline';
import { ArrowUpTrayIcon } from '@heroicons/react/24/solid';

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

export default function AnalyzeFilePage() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("No file chosen");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  // --- 2. GET THE BACKEND URL ---
  const API_URL = process.env.REACT_APP_API_URL;

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please choose a file first.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      // --- 3. THIS IS THE "STRONG LOGIC" FOR FILES ---
      // We must use FormData, just like in Postman
      const formData = new FormData();
      formData.append('file', file); // The key 'file' MUST match the backend

      // 4. Send the FormData to the backend
      const response = await axios.post(
        `${API_URL}/api/analyze/file`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      // 5. Set the result
      setResult(response.data);
      // --- END OF REAL CODE ---

    } catch (err) {
      // 6. Set a real error
      console.error("Error analyzing file:", err);
      setError(err.response?.data?.error || 'An unknown error occurred. Please try again.');
    }

    setIsLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-12">
      
      {/* --- Section 1: The "Hero" Input Form --- */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700"
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Upload Audio or Video File
            </label>
            <label className="w-full flex flex-col items-center justify-center px-4 py-10 bg-gray-700 border-2 border-dashed border-gray-600 rounded-lg text-gray-400 cursor-pointer hover:border-indigo-400 hover:bg-gray-600 transition-colors">
              <ArrowUpTrayIcon className="h-12 w-12 text-gray-500" />
              <span className="mt-2 text-sm font-medium text-white truncate">
                {fileName}
              </span>
              <span className="text-xs text-gray-400">
                Click to browse or drag & drop (.mp3, .mp4, .wav)
              </span>
              <input
                type="file"
                className="hidden"
                accept=".mp3,.mp4,.wav,.m4a"
                onChange={handleFileChange}
              />
            </label>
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
            {isLoading ? "Analyzing..." : "Analyze File"}
          </button>
        </div>
      </form>

      {/* --- Section 2: The Info Cards --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InfoCard title="How to Use" icon={<InformationCircleIcon className="h-8 w-8" />}>
          <ol className="list-decimal list-inside space-y-2">
            <li>Have an audio or video file of a speech (.mp3, .mp4, .wav).</li>
            <li>Click the "Browse" area to select your file, or drag and drop it.</li>
            <li>Click "Analyze File". This will be slow!</li>
            <li>Wait for the AI to transcribe and analyze the entire file.</li>
          </ol>
        </InfoCard>

        <InfoCard title="What This Tool Does" icon={<LightBulbIcon className="h-8 w-8" />}>
          <p>
            Your file is securely uploaded to **Cloudinary**. Then, it's transcribed by
            **Hugging Face Whisper** and analyzed by **Google Gemini**.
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