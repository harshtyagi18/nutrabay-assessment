"use client";

import { useState } from "react";

export default function SlidesTab({ slides }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!slides || slides.length === 0) {
    return (
      <div className="text-center py-24 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
        <p className="text-slate-400 font-medium italic">Presentation deck not available for this module.</p>
      </div>
    );
  }

  const handleNext = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
  };

  const handlePrev = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  return (
    <div className="space-y-12 animate-fade-in pb-16">
      {/* Professional Landscape Slide Viewport */}
      <div className="w-full bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-200/40 relative overflow-hidden min-h-[500px] flex flex-col">
        {/* Subtle Brand Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500" />
        
        {/* Slide Content - Scrollable if overflows */}
        <div className="flex-1 p-10 md:p-16 flex flex-col justify-center overflow-y-auto max-h-[70vh]">
          <div className="mb-10 flex items-center gap-4">
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em]">Phase 0{currentSlide + 1}</span>
              <div className="h-px flex-1 bg-slate-100" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-10 leading-[1.1] tracking-tight">
            {slides[currentSlide].title}
          </h2>
          
          <div className="space-y-6">
            {slides[currentSlide].content?.map((point, i) => (
              <div key={i} className="flex items-start gap-5">
                <div className="mt-2.5 w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                <span className="text-lg md:text-xl text-slate-600 font-bold leading-relaxed">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Footer */}
        <div className="px-10 py-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">SOP Training Intelligence — Professional Series</span>
            <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-400">Slide {currentSlide + 1} of {slides.length}</span>
            </div>
        </div>
      </div>

      {/* Integrated Navigation - Professional Hub */}
      <div className="flex items-center justify-between max-w-md mx-auto">
        <button
          onClick={handlePrev}
          disabled={currentSlide === 0}
          className="w-14 h-14 rounded-2xl bg-indigo-600 border border-indigo-700 text-white shadow-lg flex items-center justify-center transition-all cursor-pointer font-extrabold text-xl disabled:opacity-30 disabled:pointer-events-none disabled:bg-slate-200 disabled:border-slate-100 disabled:text-slate-400 hover:bg-indigo-700 hover:-translate-y-0.5"
        >
          
        </button>
        
        <div className="flex gap-2">
            {slides.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSlide === i ? "w-10 bg-indigo-600" : "bg-slate-200 hover:bg-slate-300"}`}
                />
            ))}
        </div>

        <button
          onClick={handleNext}
          disabled={currentSlide === slides.length - 1}
          className="w-14 h-14 rounded-2xl bg-[#111827] border border-slate-800 text-white shadow-xl flex items-center justify-center transition-all cursor-pointer font-extrabold text-xl disabled:opacity-30 disabled:pointer-events-none disabled:bg-slate-200 disabled:border-slate-100 disabled:text-slate-400 hover:bg-indigo-600 hover:-translate-y-0.5"
        >
          
        </button>
      </div>
    </div>
  );
}
