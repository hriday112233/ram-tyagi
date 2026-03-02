import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface ClinicLoginProps {
  loginId: string;
  setLoginId: (val: string) => void;
  loginPass: string;
  setLoginPass: (val: string) => void;
  loading: boolean;
  onLogin: (e: React.FormEvent) => void;
}

export const ClinicLogin: React.FC<ClinicLoginProps> = ({ loginId, setLoginId, loginPass, setLoginPass, loading, onLogin }) => {
  return (
    <div className="space-y-12 page-enter">
      <div className="text-center">
        <div className="inline-block p-4 rounded-full bg-white/5 mb-6">
          <ShieldCheck className="w-12 h-12 text-slate-400" />
        </div>
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">Portal</h2>
        <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Enterprise Authentication</p>
      </div>

      <form onSubmit={onLogin} className="space-y-6">
        <input 
          placeholder="CLINIC ID"
          value={loginId}
          onChange={e => setLoginId(e.target.value)}
          className="w-full p-8 rounded-[2.5rem] text-[12px] font-black uppercase tracking-widest"
        />
        <input 
          type="password"
          placeholder="PASSWORD"
          value={loginPass}
          onChange={e => setLoginPass(e.target.value)}
          className="w-full p-8 rounded-[2.5rem] text-[12px] font-black uppercase tracking-widest"
        />
        <button 
          type="submit"
          disabled={loading}
          className="w-full bg-white text-black py-10 rounded-[3rem] text-[14px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-white/10 disabled:opacity-30"
        >
          {loading ? 'Authenticating...' : 'Access Neural Network'}
        </button>
      </form>
    </div>
  );
};
