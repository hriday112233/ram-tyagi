import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';

interface AnalyzingProps {
  errorStatus: string | null;
}

export const Analyzing: React.FC<AnalyzingProps> = ({ errorStatus }) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-12 page-enter">
      <div className="relative">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="w-48 h-48 rounded-full border-t-4 border-lime-400 border-r-4 border-r-transparent shadow-2xl shadow-lime-400/20"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-12 h-12 text-lime-400 animate-pulse" />
        </div>
      </div>
      
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black italic uppercase tracking-tighter">Analyzing</h2>
        <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.5em] animate-pulse">Neural Link Active</p>
      </div>

      {errorStatus && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-[3rem] border-red-500/20 bg-red-500/5 flex items-start gap-4 max-w-xs"
        >
          <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
          <p className="text-[11px] font-bold text-red-200 leading-relaxed">{errorStatus}</p>
        </motion.div>
      )}
    </div>
  );
};
