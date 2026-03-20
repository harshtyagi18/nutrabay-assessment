"use client";

export default function SummaryTab({ summary, title }) {
  if (!summary) return null;

  return (
    <div className="space-y-12 animate-fade-in pb-16">
      {/* High-Density Strategic Header */}
      <div className="bg-slate-50 border border-slate-200 rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 translate-x-1/2" />
        
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-lg text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
            Strategic Synthesis
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
            {title || "Operational Training Module"}
          </h2>
          <p className="text-xl text-slate-600 font-medium max-w-4xl leading-relaxed">
            {summary.overview}
          </p>
        </div>
      </div>

      {/* Landscape Strategic Grid */}
      <div className="space-y-8">
        <div className="flex items-center gap-4">
            <h3 className="text-xl font-bold text-slate-800">Operational Takeaways</h3>
            <div className="h-px flex-1 bg-slate-100" />
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">5 Essential Points</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {summary.keyPoints?.map((point, i) => (
            <div 
              key={i} 
              className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/20 transition-all duration-500 group h-full flex flex-col"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center font-bold text-xs mb-6 transition-all">
                {String(i + 1).padStart(2, '0')}
              </div>
              <p className="text-slate-700 font-semibold leading-relaxed flex-1">
                {point}
              </p>
            </div>
          ))}

          {/* Context Sidebar integrated into grid for landscape feel */}
          <div className="md:col-span-2 lg:col-span-1 bg-blue-600 rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl shadow-blue-100">
            <div className="space-y-6">
                <section>
                    <h4 className="text-[10px] font-black text-blue-200 uppercase tracking-widest mb-3">Scope</h4>
                    <p className="text-sm font-bold leading-relaxed opacity-90">{summary.scope}</p>
                </section>
                <div className="h-px bg-white/10" />
                <section>
                    <h4 className="text-[10px] font-black text-blue-200 uppercase tracking-widest mb-3">Impact</h4>
                    <p className="text-sm font-bold italic border-l-2 border-blue-400 pl-4">{summary.importance}</p>
                </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
