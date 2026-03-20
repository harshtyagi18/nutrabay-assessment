"use client";

import { useState } from "react";

const TABS = [
  { 
    id: "summary", 
    label: "Summary", 
    icon: (
      <svg className="w-4 h-4 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
      </svg>
    ) 
  },
  { 
    id: "training", 
    label: "Training", 
    icon: (
      <svg className="w-4 h-4 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  },
  { 
    id: "quiz", 
    label: "Quiz", 
    icon: (
      <svg className="w-4 h-4 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  { 
    id: "slides", 
    label: "Slides", 
    icon: (
      <svg className="w-4 h-4 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V20M17 4V20M3 8H21M3 12H21M3 16H21" />
      </svg>
    )
  },
];

export default function ResultsPanel({ data, children }) {
  const [activeTab, setActiveTab] = useState("summary");

  return (
    <div className="w-full max-w-5xl mx-auto py-4">
      {/* Title Bar - Larger and more centered */}
      <div className="mb-10 text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
          {data.title}
        </h2>
        <div className="flex items-center justify-center gap-2">
          <span className="h-px w-8 bg-slate-200" />
          <p className="text-slate-500 font-medium text-sm">
            AI-OPTIMIZED TRAINING MODULE
          </p>
          <span className="h-px w-8 bg-slate-200" />
        </div>
      </div>

      {/* Tab Nav - Cleaner glassmorphism style for light mode */}
      <div className="flex p-1 bg-slate-100/80 backdrop-blur-sm rounded-2xl mb-10 shadow-sm border border-slate-200/50 max-w-2xl mx-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-3 px-2 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
              activeTab === tab.id
                ? "bg-white text-indigo-600 shadow-md ring-1 ring-slate-200"
                : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
            }`}
          >
            <span className="mr-2 sm:inline hidden">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area - Spacious and clean */}
      <div className="min-h-[500px] animate-fade-in relative">
        {children &&
          typeof children === "function" &&
          children(activeTab)}
      </div>
    </div>
  );
}
