"use client";

import { useState } from "react";

export default function QuizTab({ questions }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  if (!questions || questions.length === 0) return null;

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    
    if (index === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
    }
  };

  if (quizComplete) {
    return (
      <div className="text-center py-20 space-y-8 animate-fade-in bg-slate-50 rounded-[3rem] border border-slate-100">
        <div className="text-7xl"></div>
        <div className="space-y-2">
            <h3 className="text-4xl font-black text-slate-900">Assessment Complete</h3>
            <p className="text-slate-500 font-bold text-lg">Knowledge retention verified.</p>
        </div>
        <div className="text-6xl font-black text-blue-600">
          {Math.round((score / questions.length) * 100)}%
        </div>
        <button
          onClick={() => {
            setCurrentQuestion(0);
            setSelectedAnswer(null);
            setShowExplanation(false);
            setScore(0);
            setQuizComplete(false);
          }}
          className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold border border-slate-800 hover:bg-blue-600 hover:-translate-y-1 transition-all cursor-pointer shadow-xl shadow-slate-200"
        >
          Retake Assessment
        </button>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div key={currentQuestion} className="max-w-4xl mx-auto space-y-10 animate-fade-in py-8">
      {/* Quiz Progress */}
      <div className="flex items-center justify-between px-4">
        <div className="flex gap-2">
            {questions.map((_, i) => (
                <div 
                    key={i} 
                    className={`h-1.5 w-12 rounded-full transition-all duration-500 ${
                        i < currentQuestion ? "bg-emerald-400" : 
                        i === currentQuestion ? "bg-indigo-600 w-20" : "bg-slate-100"
                    }`} 
                />
            ))}
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Question {currentQuestion + 1} / {questions.length}</span>
      </div>

      {/* Question Card */}
      <div className="space-y-8">
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
          {q.question}
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {q.options.map((option, index) => {
            let statusClass = "border-slate-100 bg-white hover:border-indigo-100 hover:bg-slate-50/50";
            const isCorrect = Number(index) === Number(q.correctAnswer);
            const isSelected = selectedAnswer !== null && Number(index) === Number(selectedAnswer);

            if (selectedAnswer !== null) {
              if (isCorrect) statusClass = "border-emerald-500 bg-emerald-50 ring-4 ring-emerald-50 shadow-sm";
              else if (isSelected) statusClass = "border-rose-500 bg-rose-50 ring-4 ring-rose-50 shadow-sm";
              else statusClass = "opacity-40 border-slate-50 grayscale";
            }

            return (
              <button
                key={`${currentQuestion}-${index}`}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className={`w-full p-6 text-left rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${statusClass}`}
              >
                <div className="flex items-center gap-6">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm transition-all ${
                        isSelected ? "scale-110" : ""
                    } ${
                        selectedAnswer !== null && isCorrect ? "bg-emerald-500 text-white" :
                        isSelected && !isCorrect ? "bg-rose-500 text-white" :
                        "bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                    }`}>
                    {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-lg font-bold text-slate-700">{option}</span>
                </div>
                
                {selectedAnswer !== null && isCorrect && (
                    <span className="text-emerald-600 font-bold flex items-center gap-2 pr-4 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100 text-xs">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                        Correct
                    </span>
                )}
                {selectedAnswer !== null && isSelected && !isCorrect && (
                    <span className="text-rose-600 font-bold flex items-center gap-2 pr-4 bg-rose-50 px-4 py-2 rounded-full border border-rose-100 text-xs">
                         Choice
                    </span>
                )}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="p-8 bg-indigo-50/50 border border-indigo-100 rounded-[2rem] space-y-4 animate-slide-up">
            <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Outcome Rationale</h4>
            <p className="text-indigo-900 font-medium text-lg leading-relaxed italic">
              "{q.explanation}"
            </p>
            <button
              onClick={handleNext}
              className="mt-4 px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all cursor-pointer w-fit"
            >
              {currentQuestion < questions.length - 1 ? "Proceed to Next Question" : "Finish Assessment"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
