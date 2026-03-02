import React from 'react';
import { CheckCircle2, AlertCircle, Share2 } from 'lucide-react';
import { AnalysisResult } from '../types';

interface PatientResultsProps {
  result: AnalysisResult | null;
  onReset: () => void;
}

export const PatientResults: React.FC<PatientResultsProps> = ({ result, onReset }) => {
  if (!result) return null;

  return (
    <div className="space-y-12 page-enter">
      <div className="text-center">
        <div className="inline-block p-4 rounded-full bg-lime-400/10 mb-6">
          <CheckCircle2 className="w-12 h-12 text-lime-400" />
        </div>
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">Report</h2>
        <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Neural Diagnostic Output</p>
      </div>

      <div className="glass p-12 rounded-[4.5rem] border-white/5 space-y-10 shadow-2xl">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Clinical Summary</span>
            <span className={`text-[9px] font-black px-4 py-1.5 rounded-full border ${
              result.urgency === 'HIGH' ? 'text-red-400 border-red-400/20 bg-red-400/10' : 
              result.urgency === 'MEDIUM' ? 'text-orange-400 border-orange-400/20 bg-orange-400/10' : 
              'text-lime-400 border-lime-400/20 bg-lime-400/10'
            }`}>
              {result.urgency} PRIORITY
            </span>
          </div>
          <p className="text-2xl font-bold text-white leading-tight italic">"{result.summary}"</p>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Observations</h4>
          <div className="space-y-4">
            {result.concerns.map((c, i) => (
              <div key={i} className="flex items-start gap-4 p-6 rounded-[2rem] bg-white/5 border border-white/5">
                <AlertCircle className="w-5 h-5 text-lime-400 flex-shrink-0 mt-0.5" />
                <p className="text-[13px] font-bold text-slate-300 leading-relaxed">{c}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 rounded-[3rem] bg-lime-400 text-black">
          <h4 className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-3">AI Recommendation</h4>
          <p className="text-[14px] font-black leading-relaxed italic">{result.recommendation}</p>
        </div>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={onReset}
          className="flex-1 glass py-8 rounded-[3rem] text-[12px] font-black uppercase tracking-widest text-white border-white/10"
        >
          New Scan
        </button>
        <button className="w-20 glass rounded-[3rem] flex items-center justify-center border-white/10">
          <Share2 className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};
