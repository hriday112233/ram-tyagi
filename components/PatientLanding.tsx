import React from 'react';
import { Sparkles, Camera, ShieldCheck, Zap } from 'lucide-react';
import { AppStep } from '../types';

interface PatientLandingProps {
  onStart: (step: AppStep) => void;
}

export const PatientLanding: React.FC<PatientLandingProps> = ({ onStart }) => {
  return (
    <div className="space-y-16 page-enter">
      <div className="text-center space-y-8">
        <div className="inline-block px-6 py-2 rounded-full glass border-white/10 text-[10px] font-black uppercase tracking-[0.4em] text-lime-400 animate-pulse">
          Next-Gen AI Diagnostics
        </div>
        <h1 className="text-8xl font-black italic uppercase tracking-tighter leading-[0.85] text-white">
          Neural<br/><span className="text-lime-400">Scan</span> Pro
        </h1>
        <p className="text-[13px] font-bold text-slate-500 uppercase tracking-[0.3em] max-w-xs mx-auto leading-relaxed">
          Instant Dental Analysis Powered by Gemini 2.5 Flash
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <button 
          onClick={() => onStart(AppStep.USER_INFO)}
          className="group relative overflow-hidden bg-white text-black p-10 rounded-[4rem] flex items-center justify-between hover:scale-[1.02] transition-all shadow-2xl shadow-white/10"
        >
          <div className="relative z-10">
            <h3 className="text-4xl font-black italic uppercase tracking-tighter">Start Scan</h3>
            <p className="text-[10px] font-black uppercase tracking-widest mt-1 opacity-60">Free Analysis (2 Left)</p>
          </div>
          <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center group-hover:rotate-45 transition-transform">
            <Camera className="w-8 h-8 text-white" />
          </div>
        </button>

        <button 
          onClick={() => onStart(AppStep.LOGIN)}
          className="glass p-10 rounded-[4rem] flex items-center justify-between border-white/5 hover:border-white/20 transition-all"
        >
          <div>
            <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">Doctor Portal</h3>
            <p className="text-[10px] font-black uppercase tracking-widest mt-1 text-slate-500">Enterprise Login</p>
          </div>
          <Zap className="w-8 h-8 text-slate-700" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass p-8 rounded-[3rem] border-white/5 text-center">
          <ShieldCheck className="w-6 h-6 text-lime-400 mx-auto mb-4" />
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">HIPAA Secure</p>
        </div>
        <div className="glass p-8 rounded-[3rem] border-white/5 text-center">
          <Sparkles className="w-6 h-6 text-violet-400 mx-auto mb-4" />
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">AI Precision</p>
        </div>
      </div>
    </div>
  );
};
