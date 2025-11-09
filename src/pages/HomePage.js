// src/pages/HomePage.js
import React from 'react';
import { Link } from 'react-router-dom';
import {
  DocumentTextIcon,
  VideoCameraIcon,
  FilmIcon,
  PhotoIcon,
  ArrowDownCircleIcon,
  CpuChipIcon,
  ChartBarIcon,
  ScaleIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';
// Import logos - you can replace these with actual logo components or SVGs
import { SiReact, SiNodedotjs, SiMongodb, SiOpenai, SiHuggingface } from 'react-icons/si';

// Card for the "Analyze" section
const FeatureCard = ({ to, title, description, icon }) => (
  <Link
    to={to}
    className="block bg-gray-800 p-6 rounded-lg shadow-xl 
               border border-gray-700 
               premium-card-glow" // Our glow effect
  >
    <div className="mb-4 text-indigo-400">{icon}</div>
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </Link>
);

// Card for the "Why it Matters" section
const InfoCard = ({ title, description, icon }) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
    <div className="mb-4 text-indigo-400">{icon}</div>
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

// --- NEW ---
// Card for the "Technology" section
const TechCard = ({ name, icon }) => (
  <div className="flex flex-col items-center justify-center p-6 bg-gray-800 rounded-lg border border-gray-700 transition-colors hover:bg-gray-700">
    {icon}
    <p className="mt-3 text-sm font-medium text-gray-300">{name}</p>
  </div>
);
// --- END NEW ---

export default function HomePage() {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
        AI Parliamentary Analysis
      </h1>
      <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
        Empowering Democracy with AI.
        Turn complex debates, speeches, and articles into clear, actionable insights.
      </p>

      {/* Premium Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard
          to="/analyze/text"
          title="Analyze Text"
          description="Paste any speech or article text to get a full summary and sentiment analysis."
          icon={<DocumentTextIcon className="h-10 w-10" />}
        />
        <FeatureCard
          to="/analyze/youtube"
          title="Analyze YouTube"
          description="Provide a YouTube link to transcribe and analyze entire parliamentary debates."
          icon={<VideoCameraIcon className="h-10 w-10" />}
        />
        <FeatureCard
          to="/analyze/file"
          title="Analyze Audio/Video"
          description="Upload an .mp3 or .mp4 file to transcribe and analyze its content."
          icon={<FilmIcon className="h-10 w-10" />}
        />
        <FeatureCard
          to="/analyze/image"
          title="Scan Article"
          description="Upload an image of a newspaper article to extract and analyze the text."
          icon={<PhotoIcon className="h-10 w-10" />}
        />
      </div>

      {/* "How It Works" Section */}
      <div className="my-24 pt-16">
        <h2 className="text-3xl font-bold text-white mb-12">How It Works</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <div className="flex flex-col items-center max-w-xs">
            <ArrowDownCircleIcon className="h-12 w-12 text-indigo-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">1. Provide Content</h3>
            <p className="text-gray-400">
              Paste text, a YouTube URL, or upload an audio, video, or image file.
            </p>
          </div>
          <div className="text-gray-600 text-2xl hidden md:block">&rarr;</div>
          <div className="flex flex-col items-center max-w-xs">
            <CpuChipIcon className="h-12 w-12 text-indigo-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">2. AI Analyzes</h3>
            <p className="text-gray-400">
              Our models (Whisper & BERT) transcribe, summarize, and detect sentiment.
            </p>
          </div>
          <div className="text-gray-600 text-2xl hidden md:block">&rarr;</div>
          <div className="flex flex-col items-center max-w-xs">
            <ChartBarIcon className="h-12 w-12 text-indigo-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">3. Get Insights</h3>
            <p className="text-gray-400">
              Receive a clean summary, sentiment score, and key topics in seconds.
            </p>
          </div>
        </div>
      </div>

      {/* "Why It Matters" Section */}
      <div className="my-24">
        <h2 className="text-3xl font-bold text-white mb-12">Why This Matters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <InfoCard
            title="For Citizens"
            description="Understand complex policies and debates without needing to watch hours of footage."
            icon={<UsersIcon className="h-10 w-10" />}
          />
          <InfoCard
            title="For Journalists"
            description="Quickly gather data, fact-check, and find key quotes or sentiment trends for articles."
            icon={<ScaleIcon className="h-10 w-10" />}
          />
          <InfoCard
            title="For Researchers"
            description="Analyze political discourse at scale, tracking topics and sentiment over time."
            icon={<DocumentTextIcon className="h-10 w-10" />}
          />
        </div>
      </div>
      
      {/* --- NEW "TECHNOLOGY" SECTION --- */}
      <div className="my-24">
        <h2 className="text-3xl font-bold text-white mb-12">Powered By Premium Technology</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
          This project is built on a modern, scalable, and memory-safe architecture to handle complex AI tasks.
        </p>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4 max-w-3xl mx-auto">
          <TechCard name="React" icon={<SiReact className="h-10 w-10 text-cyan-400" />} />
          <TechCard name="Node.js" icon={<SiNodedotjs className="h-10 w-10 text-green-400" />} />
          <TechCard name="MongoDB" icon={<SiMongodb className="h-10 w-10 text-green-500" />} />
          <TechCard name="OpenAI Whisper" icon={<SiOpenai className="h-10 w-10 text-white" />} />
          <TechCard name="Hugging Face" icon={<SiHuggingface className="h-10 w-10 text-yellow-400" />} />
        </div>
      </div>

      {/* --- NEW "MISSION" SECTION --- */}
      <div className="my-24">
        <div className="max-w-4xl mx-auto p-10 bg-gray-800/50 rounded-lg shadow-xl border border-indigo-500/30">
          <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
          <blockquote className="text-2xl text-gray-300 italic relative border-l-4 border-indigo-500 pl-6">
            "To bridge the gap between governance and citizens by transforming unstructured parliamentary
            data into clear, factual, and interactive insights through the power of Artificial Intelligence."
          </blockquote>
        </div>
      </div>
    </div>
  );
}

// --- NOTE ---
// You will need to install 'react-icons' for the logos:
// npm install react-icons