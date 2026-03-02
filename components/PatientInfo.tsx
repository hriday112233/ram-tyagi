import React from 'react';
import { UserData, AppLanguage } from '../types';

interface PatientInfoProps {
  userData: UserData;
  setUserData: (data: UserData) => void;
  languages: { code: string; name: string }[];
  onNext: () => void;
}

export const PatientInfo: React.FC<PatientInfoProps> = ({ userData, setUserData, languages, onNext }) => {
  return (
    <div className="space-y-12 page-enter">
      <div className="text-center">
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">Identity</h2>
        <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Secure Patient Registration</p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <input 
            placeholder="FIRST NAME"
            value={userData.firstName}
            onChange={e => setUserData({ ...userData, firstName: e.target.value })}
            className="w-full p-8 rounded-[2.5rem] text-[12px] font-black uppercase tracking-widest"
          />
          <input 
            placeholder="LAST NAME"
            value={userData.lastName}
            onChange={e => setUserData({ ...userData, lastName: e.target.value })}
            className="w-full p-8 rounded-[2.5rem] text-[12px] font-black uppercase tracking-widest"
          />
        </div>
        <input 
          placeholder="PHONE NUMBER"
          value={userData.phone}
          onChange={e => setUserData({ ...userData, phone: e.target.value })}
          className="w-full p-8 rounded-[2.5rem] text-[12px] font-black uppercase tracking-widest"
        />
        <div className="grid grid-cols-2 gap-4">
          <input 
            placeholder="AGE"
            value={userData.age}
            onChange={e => setUserData({ ...userData, age: e.target.value })}
            className="w-full p-8 rounded-[2.5rem] text-[12px] font-black uppercase tracking-widest"
          />
          <select 
            value={userData.language}
            onChange={e => setUserData({ ...userData, language: e.target.value as AppLanguage })}
            className="w-full p-8 rounded-[2.5rem] text-[12px] font-black uppercase tracking-widest appearance-none"
          >
            {languages.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </div>
      </div>

      <button 
        onClick={onNext}
        disabled={!userData.firstName || !userData.phone}
        className="w-full bg-lime-400 text-black py-10 rounded-[3rem] text-[14px] font-black uppercase tracking-[0.4em] shadow-2xl shadow-lime-400/20 disabled:opacity-30 transition-all"
      >
        Initialize Scan
      </button>
    </div>
  );
};
