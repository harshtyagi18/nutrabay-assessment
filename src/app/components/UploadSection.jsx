"use client";

import { useState, useRef, useCallback } from "react";

export default function UploadSection({ onProcess, isProcessing }) {
  const [mode, setMode] = useState("upload");
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [pastedText, setPastedText] = useState("");
  const fileInputRef = useRef(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) validateAndSetFile(file);
  }, []);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) validateAndSetFile(file);
  };

  const validateAndSetFile = (file) => {
    const validTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ];
    const extension = file.name.split(".").pop().toLowerCase();
    const isValidExtension = ["pdf", "doc", "docx"].includes(extension);

    if (validTypes.includes(file.type) || isValidExtension) {
      setSelectedFile(file);
    } else {
      alert("Please upload only PDF or DOC/DOCX files.");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    if (mode === "upload" && selectedFile) {
      onProcess({ file: selectedFile });
    } else if (mode === "text" && pastedText.trim()) {
      onProcess({ text: pastedText });
    }
  };

  const handleTrySample = async () => {
    try {
      const res = await fetch("/sample-sop.txt");
      const text = await res.text();
      onProcess({ text });
    } catch {
      alert("Failed to load sample SOP");
    }
  };

  const isReady =
    (mode === "upload" && selectedFile) ||
    (mode === "text" && pastedText.trim().length > 50);

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Mode Tabs */}
      <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
        <button
          onClick={() => setMode("upload")}
          className={`flex-1 py-2.5 px-4 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer ${
            mode === "upload"
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
           File Upload
        </button>
        <button
          onClick={() => setMode("text")}
          className={`flex-1 py-2.5 px-4 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer ${
            mode === "text"
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
           Paste Text
        </button>
      </div>

      {/* Upload Zone */}
      {mode === "upload" && (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-3xl p-16 text-center cursor-pointer transition-all duration-300 ${
            dragActive
              ? "border-indigo-500 bg-indigo-50"
              : selectedFile
              ? "border-emerald-200 bg-emerald-50/30"
              : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50/50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />
          {selectedFile ? (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold text-slate-800 truncate px-4">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Ready to process • {(selectedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold text-slate-800">
                  Drop your SOP here
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Supports PDF, DOC, DOCX
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Text Input */}
      {mode === "text" && (
        <textarea
          value={pastedText}
          onChange={(e) => setPastedText(e.target.value)}
          placeholder="Paste your SOP content here (minimum 50 characters)..."
          className="w-full h-80 bg-white border border-slate-200 rounded-3xl p-8 text-slate-700 placeholder:text-slate-400 resize-none focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 text-base leading-relaxed shadow-sm"
        />
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <button
          onClick={handleSubmit}
          disabled={!isReady || isProcessing}
          className={`flex-[2] py-4 rounded-2xl font-bold text-base transition-all duration-300 cursor-pointer ${
            isReady && !isProcessing
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          {isProcessing ? (
            <span className="flex items-center justify-center gap-3">
              <svg
                className="animate-spin h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Processing SOP...
            </span>
          ) : (
            " Generate Training Content"
          )}
        </button>
        <button
          onClick={handleTrySample}
          disabled={isProcessing}
          className="flex-1 py-4 px-6 rounded-2xl font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 cursor-pointer disabled:opacity-50"
        >
          Try Sample
        </button>
      </div>
      <p className="text-center text-slate-400 text-xs mt-6">
        No account required • 100% Local Processing with Ollama
      </p>
    </div>
  );
}
