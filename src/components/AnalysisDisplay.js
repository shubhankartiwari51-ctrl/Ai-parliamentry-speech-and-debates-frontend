// src/components/AnalysisDisplay.js
import React from 'react';

// A helper to style the sentiment
const getSentimentClass = (sentiment) => {
  switch (sentiment) {
    case 'POSITIVE':
      return 'bg-green-600 text-green-100';
    case 'NEGATIVE':
      return 'bg-red-600 text-red-100';
    default:
      return 'bg-gray-600 text-gray-100';
  }
};

export default function AnalysisDisplay({ result }) {
  if (!result) return null;

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-6 space-y-6 animate-fadeIn">
      {/* Summary */}
      <div className="text-white">
        <h2 className="text-2xl font-semibold mb-3">Summary</h2>
        <p className="text-gray-300 leading-relaxed">{result.summary}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sentiment */}
        <div>
          <h3 className="text-lg font-medium text-gray-400 mb-2">Sentiment</h3>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${getSentimentClass(
              result.sentiment
            )}`}
          >
            {result.sentiment}
          </span>
        </div>

        {/* Topics */}
        <div>
          <h3 className="text-lg font-medium text-gray-400 mb-2">Key Topics</h3>
          <div className="flex flex-wrap gap-2">
            {result.topics.map((topic) => (
              <span
                key={topic}
                className="bg-indigo-800 text-indigo-100 px-3 py-1 rounded-full text-sm"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}