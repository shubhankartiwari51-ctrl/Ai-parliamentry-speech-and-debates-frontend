// frontend/src/pages/AnalyzeTextPage.js
import React, { useState } from 'react';
import axios from 'axios';
import { InformationCircleIcon, LightBulbIcon } from '@heroicons/react/24/outline';

const InfoCard = ({ title, icon, children }) => (
  <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg border border-gray-700 h-full">
    <div className="flex items-center gap-3 mb-4">
      <div className="text-indigo-400">{icon}</div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
    <div className="text-gray-300 space-y-3">{children}</div>
  </div>
);

export default function AnalyzeTextPage() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  // ✅ Use only environment variable for backend API URL
  const API_URL = process.env.REACT_APP_API_URL;
  const ENDPOINT = `${API_URL}/api/analyze/text`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(ENDPOINT, { text });
      setResult(response.data);
    } catch (err) {
      console.error('Error analyzing text:', err);
      setError(
        err.response?.data?.error ||
        err.message ||
        'An unknown error occurred. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const getSentiment = (r) =>
    r?.sentiment?.label || r?.sentiment || r?.overall_sentiment || 'unknown';

  const getScore = (r) =>
    r?.sentiment?.score ?? r?.score ?? r?.sentiment_score ?? null;

  const getBadgeClasses = (label) => {
    const l = String(label || '').toLowerCase();
    if (l.includes('pos')) return 'bg-green-900/40 text-green-300 border-green-700';
    if (l.includes('neg')) return 'bg-red-900/40 text-red-300 border-red-700';
    if (l.includes('neu')) return 'bg-yellow-900/40 text-yellow-300 border-yellow-700';
    return 'bg-gray-900/40 text-gray-300 border-gray-700';
  };

  const summaryText =
    result?.summary ||
    result?.overview ||
    result?.data?.summary ||
    null;

  return (
    <div className="max-w-3xl mx-auto space-y-12">
      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700"
      >
        <div className="space-y-6">
          <div>
            <label htmlFor="text-input" className="block text-sm font-medium text-gray-300 mb-2">
              Paste your text here
            </label>
            <textarea
              id="text-input"
              rows={15}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600
                         rounded-lg text-white placeholder-gray-400 focus:outline-none
                         focus:ring-2 focus:ring-indigo-500"
              placeholder="Start pasting a speech, article, or any text..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold
                       py-3 px-4 rounded-lg shadow-md transition duration-300
                       focus:outline-none focus:ring-2 focus:ring-indigo-500
                       disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Analyzing…' : 'Analyze Text'}
          </button>

          <p className="text-xs text-gray-400 text-center">API: {ENDPOINT}</p>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InfoCard title="How to Use" icon={<InformationCircleIcon className="h-8 w-8" />}>
          <ol className="list-decimal list-inside space-y-1">
            <li>Paste any text above.</li>
            <li>Click <span className="text-indigo-300">Analyze Text</span>.</li>
            <li>See the color-coded summary and sentiment.</li>
          </ol>
        </InfoCard>

        <InfoCard title="What This Tool Does" icon={<LightBulbIcon className="h-8 w-8" />}>
          <p>
            Sends your text to the backend, which calls the LLM to generate
            a concise summary and a sentiment score.
          </p>
        </InfoCard>
      </div>

      <div className="mt-8 space-y-4">
        {isLoading && (
          <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg text-gray-300">
            Working on it…
          </div>
        )}

        {error && (
          <div className="text-red-300 bg-red-900/40 border border-red-700 p-4 rounded-lg">
            {error}
          </div>
        )}

        {result && (
          <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
            <div className="p-5 border-b border-gray-700 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Analysis Result</h3>
              <span
                className={`px-3 py-1 text-sm rounded-full border ${getBadgeClasses(
                  getSentiment(result)
                )}`}
                title={getScore(result) != null ? `Score: ${getScore(result)}` : ''}
              >
                Sentiment: {String(getSentiment(result)).toUpperCase()}
                {getScore(result) != null ? ` • ${getScore(result)}` : ''}
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <div className="text-sm uppercase tracking-wide text-gray-400 mb-2">Summary</div>
                {summaryText ? (
                  <p className="leading-7 text-gray-100">
                    {summaryText}
                  </p>
                ) : (
                  <pre className="text-sm text-gray-200 bg-gray-900/60 p-3 rounded-md overflow-x-auto">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
