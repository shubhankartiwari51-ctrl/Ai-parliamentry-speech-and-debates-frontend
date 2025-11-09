// src/pages/AboutPage.js
import React from 'react';
import {
  CpuChipIcon,
  ScaleIcon,
  UsersIcon,
  BookOpenIcon,
  CodeBracketIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

// Re-usable card for this page
const InfoCard = ({ title, description, icon }) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 h-full">
    <div className="mb-4 text-indigo-400">{icon}</div>
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

export default function AboutPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-12">About This Project</h1>
      <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-16">
        This platform was built as a B.Tech project to explore how modern AI can make democratic processes
        more transparent and accessible to everyone. We use cutting-edge models to analyze, summarize, and
        demystify complex political discourse.
      </p>

      {/* "Good Cards" Grid - NOW EXPANDED */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <InfoCard
          title="Our Mission"
          description="To empower citizens, journalists, and researchers with AI-driven tools to
                       understand political trends and hold representatives accountable."
          icon={<UsersIcon className="h-10 w-10" />}
        />
        
        {/* --- NEW CARD --- */}
        <InfoCard
          title="Project Motive"
          description="The goal was to solve the 'information overload' problem. By making
                       debates summarizable and searchable, we lower the barrier to civic engagement."
          icon={<SparklesIcon className="h-10 w-10" />}
        />
        
        {/* --- NEW CARD --- */}
        <InfoCard
          title="How It's Built"
          description="A lightweight MERN stack (React, Node) acts as a 'manager', outsourcing heavy AI
                       tasks to serverless APIs (Whisper, Hugging Face) to prevent memory crashes."
          icon={<CodeBracketIcon className="h-10 w-10" />}
        />
        
        <InfoCard
          title="Key Technologies"
          description="We use OpenAI Whisper for robust transcription, and various Hugging Face
                       models (like BERT and BART) for summarization and sentiment analysis."
          icon={<CpuChipIcon className="h-10 w-10" />}
        />
        
        <InfoCard
          title="Ethical AI"
          description="Our goal is to provide unbiased, data-driven analysis. The AI models summarize
                       and detect sentiment, not create opinions. All insights are based on the source."
          icon={<ScaleIcon className="h-10 w-10" />}
        />
        
        {/* --- NEW CARD --- */}
        <InfoCard
          title="About the Developer"
          description="Built by Shubhankar Tiwari, a Computer Science & Engineering student at
                       Babu Banarasi Das University, as a partial fulfillment for the B.Tech degree."
          icon={<BookOpenIcon className="h-10 w-10" />}
        />
      </div>
    </div>
  );
}