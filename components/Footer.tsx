
import React from 'react';

export const Footer: React.FC = () => {
  const clinicName = localStorage.getItem('dentamaster_clinic_name') || 'DentaMaster Pro AI';
  return (
    <footer className="py-12 px-6 text-center bg-white border-t border-slate-100 mt-12 space-y-6">
      <div className="space-y-1">
        <p className="font-black text-[11px] text-slate-800 uppercase tracking-widest">© 2025 {clinicName}</p>
        <p className="font-bold text-[9px] text-slate-400 uppercase italic tracking-tighter">Developed & Licensed by: Ram Tyagi</p>
      </div>
      
      <div className="flex flex-col items-center gap-1">
        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Owner: ramtyagi@wellnesspathcare.com</p>
        <p className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">Support: +91 9810923437</p>
      </div>

      <p className="mt-6 text-[8px] max-w-xs mx-auto leading-relaxed text-slate-400 font-medium">
        Medical Screening Disclaimer: This AI analysis is for lead triage and visual screening only. 
        All clinical decisions must be confirmed by a licensed dental professional.
      </p>
    </footer>
  );
};
