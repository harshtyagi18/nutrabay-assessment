"use client";

import { useState } from "react";

export default function TrainingTab({ steps, workflow }) {
  const [expandedStep, setExpandedStep] = useState(0);

  if (!steps || steps.length === 0) return null;

  return (
    <div className="space-y-20 animate-fade-in pb-20">
      {/* Wide Landscape Training Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Side: Steps Navigation/Accordion - High Visibility */}
        <div className="lg:col-span-8 space-y-6">
            <div className="mb-10">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Operational Protocol</h3>
                <p className="text-slate-500 font-medium">Step-by-step methodology for internal compliance.</p>
            </div>

            <div className="space-y-4">
                {steps.map((step, index) => (
                <div
                    key={step.stepNumber}
                    className={`bg-white border transition-all duration-300 rounded-3xl overflow-hidden ${
                    expandedStep === index
                        ? "border-blue-200 ring-4 ring-blue-50/50"
                        : "border-slate-100 hover:border-slate-200"
                    }`}
                >
                    <button
                        onClick={() => setExpandedStep(expandedStep === index ? -1 : index)}
                        className="w-full flex items-center gap-6 p-6 text-left cursor-pointer"
                    >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black ${
                        expandedStep === index ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"
                    }`}>
                        {String(step.stepNumber).padStart(2, '0')}
                    </div>
                    <h4 className={`text-lg font-bold flex-1 ${expandedStep === index ? "text-blue-600" : "text-slate-800"}`}>
                        {step.title}
                    </h4>
                    <span className={`text-slate-300 transition-transform ${expandedStep === index ? "rotate-180" : ""}`}>▼</span>
                    </button>

                    {expandedStep === index && (
                    <div className="px-6 pb-8 pt-2 space-y-8 animate-fade-in lg:ml-18">
                        <p className="text-lg text-slate-600 leading-relaxed font-bold">
                            {step.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {step.keyActions?.map((action, i) => (
                                <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm font-bold text-slate-700">
                                    <span className="w-5 h-5 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-[10px]"></span>
                                    {action}
                                </div>
                            ))}
                        </div>

                        {step.tips && (
                            <div className="p-6 bg-slate-900 rounded-2xl text-slate-300 text-sm font-medium border-l-4 border-blue-500">
                                <span className="text-blue-400 font-black uppercase text-[10px] tracking-widest block mb-1">Internal Insight</span>
                                {step.tips}
                            </div>
                        )}
                    </div>
                    )}
                </div>
                ))}
            </div>
        </div>

        {/* Right Side: Macro Workflow - Persistent Landscape View */}
        <div className="lg:col-span-4 lg:sticky lg:top-10 h-fit space-y-8">
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-10 text-center">Master Process Flow</h4>
                
                <div className="space-y-0 relative">
                    {/* Continuous Vertical Connecting Line */}
                    <div className="absolute left-[23px] top-6 bottom-20 w-[2px] bg-slate-100" />

                    {workflow?.map((w, i) => (
                        <div key={w.id} className="flex gap-8 relative z-10 group">
                            <div className="flex flex-col items-center">
                                <div className={`w-12 h-12 rounded-2xl bg-white border-2 transition-all duration-300 flex items-center justify-center text-xs font-black shadow-sm ${
                                    i === expandedStep ? "border-indigo-500 text-indigo-600 scale-110" : "border-slate-100 text-slate-400 group-hover:border-slate-200"
                                }`}>
                                    {i + 1}
                                </div>
                            </div>
                            <div className="flex-1 pt-1 pb-10">
                                <h5 className={`text-sm font-extrabold mb-1.5 transition-colors ${i === expandedStep ? "text-indigo-600" : "text-slate-800"}`}>{w.label}</h5>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">{w.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 p-6 bg-indigo-50 border border-indigo-100 rounded-3xl text-center">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Operational Readiness</p>
                    <div className="text-2xl font-black text-indigo-700">100% Verified</div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
