import React from 'react';
import { Camera, CheckCircle2 } from 'lucide-react';
import { DentalMedia } from '../types';

interface CaptureGridProps {
  mediaItems: DentalMedia[];
  onCapture: (id: string, file: File) => void;
  onAnalyze: () => void;
}

export const CaptureGrid: React.FC<CaptureGridProps> = ({ mediaItems, onCapture, onAnalyze }) => {
  return (
    <div className="space-y-12 page-enter">
      <div className="text-center">
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">Capture</h2>
        <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Neural Scan Sequence</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {mediaItems.map((item) => (
          <div key={item.id} className="glass p-8 rounded-[3.5rem] border border-white/5 relative overflow-hidden">
            <div className="flex items-center justify-between relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h4 className="text-2xl font-black italic uppercase tracking-tighter text-white">{item.label}</h4>
                  {item.isMandatory && <span className="text-[8px] font-black text-red-500 uppercase tracking-widest bg-red-500/10 px-2 py-1 rounded-full">Required</span>}
                </div>
                <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">{item.description}</p>
              </div>
              
              <label className={`w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-all ${item.file ? 'bg-lime-400 text-black' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                <input 
                  type="file" 
                  accept={item.type === 'video' ? 'video/*' : 'image/*'} 
                  capture="user"
                  className="hidden" 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onCapture(item.id, file);
                  }}
                />
                {item.file ? <CheckCircle2 className="w-8 h-8" /> : <Camera className="w-8 h-8" />}
              </label>
            </div>
            
            {item.previewUrl && (
              <div className="mt-6 rounded-[2rem] overflow-hidden border border-white/10">
                {item.type === 'video' ? (
                  <video src={item.previewUrl} className="w-full h-48 object-cover" controls />
                ) : (
                  <img src={item.previewUrl} className="w-full h-48 object-cover" />
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <button 
        onClick={onAnalyze}
        className="w-full bg-white text-black py-10 rounded-[3rem] text-[14px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-white/10"
      >
        Neural Analysis
      </button>
    </div>
  );
};
