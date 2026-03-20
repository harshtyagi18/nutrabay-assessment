"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import UploadSection from "./components/UploadSection";
import ResultsPanel from "./components/ResultsPanel";
import SummaryTab from "./components/SummaryTab";
import TrainingTab from "./components/TrainingTab";
import QuizTab from "./components/QuizTab";
import SlidesTab from "./components/SlidesTab";

const ExportButton = dynamic(() => import("./components/ExportButton"), { ssr: false });

export default function Home() {
  const [state, setState] = useState("idle");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState({ percent: 0, status: "Initializing..." });

  const handleProcess = async ({ file, text }) => {
    setState("processing");
    setError("");
    setProgress({ percent: 10, status: "Analyzing raw extraction..." });


    const progInterval = setInterval(() => {
        setProgress(prev => {
            if (prev.percent < 30) return { percent: prev.percent + 2, status: "Parsing SOP structure..." };
            if (prev.percent < 60) return { percent: prev.percent + 1, status: "Synthesizing core concepts..." };
            if (prev.percent < 90) return { percent: prev.percent + 0.5, status: "Orchestrating training modules..." };
            return { percent: 92, status: "Finalizing and formatting..." };
        });
    }, 1000);

    try {
      const formData = new FormData();
      if (file) {
        formData.append("file", file);
      } else if (text) {
        formData.append("text", text);
      }

      const response = await fetch("/api/sop", {
        method: "POST",
        body: formData,
      });

      clearInterval(progInterval);


      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        throw new Error(`Server returned unexpected response: ${text.substring(0, 100)}`);
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to process SOP");
      }

      setProgress({ percent: 100, status: "Knowledge extraction complete!" });
      setTimeout(() => {
        setResult(data.data);
        setState("done");
      }, 500);
    } catch (err) {
      clearInterval(progInterval);
      setError(err.message);
      setState("error");
    }
  };

  const handleReset = () => {
    setState("idle");
    setResult(null);
    setError("");
    setProgress({ percent: 0, status: "" });
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#f8fafc]">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-40 animate-pulse-soft" />
        <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] bg-blue-50 rounded-full blur-[100px] opacity-30 animate-pulse-soft delay-1000" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 md:py-16">
        {/* Modern Clean Header - Wide & Landscape-Ready */}
        <header className="max-w-5xl mx-auto text-center mb-16 md:mb-20">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#111827] tracking-tighter leading-[0.95] mb-6">
            Intelligent <span className="text-indigo-600">SOP</span> Ops <span className="text-slate-300">/</span> Training
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Transform complex operational documents into professional training workflows, assessments, and landscape presentations.
          </p>
        </header>

        {/* Core Workflow Area - Wide Layout */}
        <div className="max-w-7xl mx-auto">
          {state === "idle" || state === "error" ? (
            <div className="space-y-12 animate-fade-in">
              <div className="bg-white p-3 rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100">
                <UploadSection onProcess={handleProcess} isProcessing={false} />
              </div>
              
              {state === "error" && (
                <div className="p-5 bg-rose-50 border border-rose-100 rounded-2xl text-rose-700 font-bold text-center animate-fade-in">
                  {error}
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                {[
                  { 
                    icon: (
                      <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    ), 
                    t: "Deep Extraction", 
                    d: "Military-grade text parsing for PDF & DOCX." 
                  },
                  { 
                    icon: (
                      <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    ), 
                    t: "SOP Intelligence", 
                    d: "Context-aware synthesis of operational rules." 
                  },
                  { 
                    icon: (
                      <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10m9-10h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2v-8a2 2 0 012-2zm6-1h2a2 2 0 012 2v12a2 2 0 01-2 2h-2a2 2 0 01-2-2V6a2 2 0 012-2z" />
                      </svg>
                    ), 
                    t: "Workflow Analytics", 
                    d: "High-level process flow visualization." 
                  }
                ].map((f, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all group">
                    <div className="mb-4 group-hover:scale-110 transition-transform">{f.icon}</div>
                    <h4 className="font-bold text-slate-800 mb-2">{f.t}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">{f.d}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : state === "processing" ? (
            <div className="text-center py-40 max-w-2xl mx-auto space-y-12 animate-fade-in">
              <div className="space-y-4">
                <div className="flex justify-between items-end mb-2">
                    <h3 className="text-2xl font-black text-slate-900">{progress.status}</h3>
                    <span className="text-indigo-600 font-black text-3xl font-mono">{Math.round(progress.percent)}%</span>
                </div>
                
                <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-1">
                    <div 
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${progress.percent}%` }}
                    />
                </div>
              </div>
              
              <div className="flex justify-center gap-12 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">
                <div className={progress.percent > 10 ? "text-indigo-500" : ""}>Step 01: Extract</div>
                <div className={progress.percent > 35 ? "text-indigo-500" : ""}>Step 02: Synthesize</div>
                <div className={progress.percent > 70 ? "text-indigo-500" : ""}>Step 03: Complete</div>
              </div>
            </div>
          ) : (
            <div className="space-y-10 animate-fade-in">
              <div className="flex items-center justify-between px-4">
                <button
                  onClick={handleReset}
                  className="text-slate-400 font-bold hover:text-indigo-600 transition-colors flex items-center gap-2 text-sm"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  New Document
                </button>
                <ExportButton data={result} />
              </div>

              {/* Data Visualization Area - Full Width */}
              <div className="bg-white p-6 md:p-12 rounded-[3.5rem] shadow-2xl shadow-indigo-900/5 border border-slate-50">
                <ResultsPanel data={result}>
                  {(activeTab) => (
                    <>
                      {activeTab === "summary" && (
                        <SummaryTab summary={result.summary} title={result.title} />
                      )}
                      {activeTab === "training" && (
                        <TrainingTab steps={result.trainingSteps} workflow={result.workflow} />
                      )}
                      {activeTab === "quiz" && (
                        <QuizTab questions={result.quiz} />
                      )}
                      {activeTab === "slides" && (
                        <SlidesTab slides={result.slides} />
                      )}
                    </>
                  )}
                </ResultsPanel>
              </div>
            </div>
          )}
        </div>

        {/* Brand Footer */}
        <footer className="text-center mt-32 pt-12 border-t border-slate-100">
          <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">
            made by harsh tyagi for nutrabay ai intern assessment
          </p>
        </footer>
      </div>
    </main>
  );
}
