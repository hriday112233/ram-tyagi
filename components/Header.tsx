
import React from 'react';

interface HeaderProps {
  onPricingClick?: () => void;
  onHomeClick?: () => void;
  onBackClick?: () => void;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onPricingClick, onHomeClick, onBackClick, showBack }) => (
  <header className="glass sticky top-0 z-50 pt-safe border-b border-white/5 shadow-2xl">
    <div className="max-w-lg mx-auto px-5 h-20 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {showBack && (
          <button 
            onClick={onBackClick}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center active:scale-90 transition-all mr-1 group"
          >
            <span className="text-violet-400 group-hover:text-lime-400 transition-colors">←</span>
          </button>
        )}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={onHomeClick}
        >
          <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.4)] overflow-hidden">
            <span className="text-xl">🦷</span>
          </div>
          <span className="font-black text-xl tracking-tighter text-white flex items-center uppercase italic">
            Denta<span className="text-lime-400">Master</span>
          </span>
        </div>
      </div>
      
      <button 
        onClick={onPricingClick}
        className="bg-lime-400 px-4 py-2 rounded-full shadow-[0_0_10px_rgba(163,230,53,0.3)] active:scale-95 transition-all"
      >
        <span className="text-[9px] font-black text-black uppercase tracking-widest">Upgrade</span>
      </button>
    </div>
  </header>
);
