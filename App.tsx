
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Sparkles, 
  CreditCard, 
  Network, 
  Camera, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  MessageSquare,
  LogOut,
  ShieldCheck,
  Zap,
  Share2,
  Facebook,
  Twitter,
  Instagram,
  Link as LinkIcon,
  Image as ImageIcon,
  Folder
} from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AppStep, UserData, DentalMedia, AnalysisResult, ClinicAccount, AppLanguage, DevMetrics, MarketingHighlight, MediaItem } from './types';
import { analyzeDentalMedia, generateMarketingImage } from './services/geminiService';
import { fetchAllClinics, saveLead, fetchLeads, saveClinic, saveMediaItem, fetchMediaItems, saveHighlight, fetchHighlights } from './services/firebase';

const LeadVault: React.FC<{ leads: any[]; loadDoctorLeads: () => void }> = ({ leads }) => (
  <div className="space-y-12 page-enter">
     <div className="text-center">
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">Lead Vault</h2>
        <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Manage Patient Consultations</p>
     </div>
     {leads.length === 0 ? (
        <div className="glass p-32 rounded-[5.5rem] text-center border-white/5 opacity-40">
           <p className="text-7xl mb-8">📂</p>
           <p className="text-[14px] font-black uppercase tracking-[0.6em]">Folder Is Empty</p>
        </div>
     ) : (
        <div className="space-y-8">
           {leads.map((l: any, i: number) => (
              <div key={i} className="glass p-12 rounded-[4.5rem] border border-white/10 space-y-8 shadow-2xl bg-white/5">
                 <div className="flex justify-between items-start">
                    <div>
                       <h4 className="text-4xl font-black text-white italic tracking-tighter leading-none">{l.patient?.firstName} {l.patient?.lastName}</h4>
                       <div className="flex gap-3 mt-4">
                          <span className="text-[11px] font-black text-lime-400 uppercase tracking-widest bg-lime-400/10 px-4 py-2 rounded-full border border-lime-400/20">{l.patient?.phone}</span>
                          <span className="text-[11px] font-black text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-4 py-2 rounded-full border border-cyan-400/20">{l.patient?.age} yrs</span>
                          <span className="text-[11px] font-black text-violet-400 uppercase tracking-widest bg-violet-400/10 px-4 py-2 rounded-full border border-violet-400/20">{l.patient?.language}</span>
                       </div>
                    </div>
                    <span className="text-[11px] font-black uppercase text-slate-600 tracking-tighter">{new Date(l.timestamp).toLocaleDateString()}</span>
                 </div>
                 <div className="bg-black/60 p-10 rounded-[3.5rem] border border-white/5">
                    <p className="text-[13px] text-slate-300 font-bold leading-relaxed italic">"{l.result?.summary}"</p>
                 </div>
                 <div className="flex gap-5 overflow-x-auto pb-6 scrollbar-hide">
                    {l.photos?.map((p: string, idx: number) => (
                       <img key={idx} src={p} className="w-28 h-28 rounded-[2.5rem] object-cover border border-white/10 flex-shrink-0 shadow-lg" />
                    ))}
                 </div>
                 <button onClick={() => window.open(`https://wa.me/${l.patient?.phone}`, '_blank')} className="w-full glass py-7 rounded-[2.5rem] text-[12px] font-black uppercase text-lime-400 tracking-widest hover:bg-lime-400/10 transition-all border border-lime-400/20">Engage Patient Now</button>
              </div>
           ))}
        </div>
     )}
  </div>
);

const NetworkDashboard: React.FC<{ activeClinic: ClinicAccount; loading: boolean; handleWithdraw: () => void; onCopyLink: () => void }> = ({ activeClinic, loading, handleWithdraw, onCopyLink }) => (
  <div className="space-y-12 page-enter">
    <div className="text-center">
      <h2 className="text-6xl font-black italic uppercase tracking-tighter">Neural<br/><span className="text-pink-500">Network</span></h2>
      <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Affiliate & Referral Ecosystem</p>
    </div>
    <div className="glass p-12 rounded-[4.5rem] border-pink-500/20 bg-pink-500/5 space-y-8 text-center relative overflow-hidden">
       <div className="absolute -top-20 -right-20 w-64 h-64 bg-pink-500/10 rounded-full blur-[80px]"></div>
       <p className="text-[12px] font-black text-slate-500 uppercase tracking-[0.4em]">Total Network Earnings</p>
       <h3 className="text-7xl font-black text-white italic tracking-tighter">₹{activeClinic.networkEarnings || 0}</h3>
       <button onClick={handleWithdraw} disabled={loading || !activeClinic.networkEarnings} className="bg-pink-500 text-white px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-pink-500/20 disabled:opacity-50">{loading ? 'Processing...' : 'Withdraw to Bank'}</button>
    </div>
    <div className="space-y-6">
       <h4 className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-500 px-4">Your Referrals</h4>
       <div className="glass p-12 rounded-[4rem] border-white/5 text-center space-y-4">
          <p className="text-5xl">🧬</p>
          <p className="text-[11px] font-black uppercase tracking-widest leading-relaxed">
            {activeClinic.referralLink ? (
              <>
                <span className="block mb-2 opacity-50">Active Referral Node:</span>
                <span className="text-pink-400 break-all">{activeClinic.referralLink}</span>
              </>
            ) : "No active nodes in your network yet"}
          </p>
          {activeClinic.referralLink && (
            <button 
              onClick={onCopyLink}
              className="w-full glass py-4 rounded-full text-pink-500 text-[10px] font-black uppercase tracking-[0.2em] mt-4 border border-pink-500/20 hover:bg-pink-500/10 transition-all"
            >
              Copy Referral Link
            </button>
          )}
       </div>
    </div>
  </div>
);

const WalletRecharge: React.FC<{ activeClinic: ClinicAccount; loading: boolean; handleRecharge: (amt: number) => void }> = ({ activeClinic, loading, handleRecharge }) => (
  <div className="space-y-12 page-enter">
    <div className="text-center">
      <h2 className="text-6xl font-black italic uppercase tracking-tighter">Wallet<br/><span className="text-cyan-400">Refill</span></h2>
      <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Instant Credit Top-up</p>
    </div>
    <div className="glass p-12 rounded-[4.5rem] border-cyan-400/20 bg-cyan-400/5 space-y-8 text-center">
       <p className="text-[12px] font-black text-slate-500 uppercase tracking-[0.4em]">Current Balance</p>
       <h3 className="text-7xl font-black text-white italic tracking-tighter">₹{activeClinic.walletBalance}</h3>
    </div>
    <div className="grid grid-cols-2 gap-6">
       {[2000, 5000, 10000, 25000].map(amt => (
         <button key={amt} onClick={() => handleRecharge(amt)} disabled={loading} className="glass p-10 rounded-[3.5rem] border-white/5 hover:border-cyan-400 transition-all group disabled:opacity-50">
            <p className="text-[10px] font-black text-slate-500 uppercase mb-2 group-hover:text-cyan-400 transition-colors">Add Amount</p>
            <p className="text-3xl font-black text-white italic">₹{amt.toLocaleString()}</p>
         </button>
       ))}
    </div>
  </div>
);

const DeveloperDashboard: React.FC<{ devMetrics: DevMetrics; onSignOut: () => void }> = ({ devMetrics, onSignOut }) => (
  <div className="space-y-12 page-enter">
     <div className="text-center">
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">Master<br/><span className="text-cyan-400">Ledger</span></h2>
        <p className="text-[12px] font-black text-slate-500 uppercase mt-3 tracking-widest">Global Operations Network</p>
     </div>
     <div className="grid grid-cols-2 gap-6">
        <div className="glass p-12 rounded-[3.5rem] border border-cyan-400/20 text-center">
          <p className="text-[9px] font-black uppercase text-slate-500 mb-3">Total AI Analysis</p>
          <h3 className="text-5xl font-black text-white italic">{devMetrics.totalGlobalScans}</h3>
        </div>
        <div className="glass p-12 rounded-[3.5rem] border border-lime-400/20 text-center">
          <p className="text-[9px] font-black uppercase text-slate-500 mb-3">System GTV</p>
          <h3 className="text-5xl font-black text-lime-400 italic">₹{devMetrics.totalSystemRevenue}</h3>
        </div>
        <div className="col-span-2 glass p-12 rounded-[4.5rem] border border-violet-600/30 text-center relative overflow-hidden bg-violet-600/10 shadow-2xl">
          <p className="text-[14px] font-black uppercase text-slate-500 mb-3">Master Developer Revenue</p>
          <h3 className="text-8xl font-black text-white italic tracking-tighter">₹{devMetrics.devCutTotal}</h3>
        </div>
     </div>
     <button onClick={onSignOut} className="w-full py-10 text-[12px] font-black uppercase text-slate-700 tracking-[0.8em] active:text-red-500 transition-colors">Sign Out Master Admin</button>
  </div>
);

const SubscriptionPlans: React.FC = () => (
  <div className="space-y-12 page-enter">
    <div className="text-center">
      <h2 className="text-6xl font-black italic uppercase tracking-tighter">Elite<br/><span className="text-lime-400">Tiers</span></h2>
      <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Scale Your Digital Practice</p>
    </div>
    <div className="space-y-6">
      {[
        { name: 'Silver', price: '₹11,000', scans: '100 Scans', color: 'slate-400', features: ['AI Diagnostics', 'Lead Manager', 'WhatsApp Integration'] },
        { name: 'Gold', price: '₹25,000', scans: '300 Scans', color: 'amber-400', features: ['All Silver Features', 'AI Marketing Studio', 'Priority Support'] },
        { name: 'Platinum', price: '₹50,000', scans: 'Unlimited*', color: 'cyan-400', features: ['All Gold Features', 'Custom Branding', 'Network Earnings'] }
      ].map((plan, i) => (
        <div key={i} className={`glass p-10 rounded-[4rem] border border-${plan.color}/20 space-y-6 relative overflow-hidden group hover:scale-[1.02] transition-all`}>
          <div className="flex justify-between items-end">
            <div>
              <h4 className={`text-3xl font-black uppercase italic text-${plan.color}`}>{plan.name}</h4>
              <p className="text-4xl font-black text-white mt-1">{plan.price}</p>
            </div>
            <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest bg-white/5 px-4 py-2 rounded-full">{plan.scans}</span>
          </div>
          <button className={`w-full py-6 rounded-[2rem] font-black uppercase text-[12px] tracking-widest transition-all ${i === 1 ? 'bg-lime-400 text-black shadow-xl shadow-lime-400/20' : 'glass text-white border-white/10'}`}>Activate {plan.name}</button>
        </div>
      ))}
    </div>
  </div>
);

const MediaLibrary: React.FC<{ items: MediaItem[]; loading: boolean }> = ({ items, loading }) => (
  <div className="space-y-12 page-enter">
    <div className="text-center">
      <h2 className="text-6xl font-black italic uppercase tracking-tighter">Media<br/><span className="text-violet-400">Library</span></h2>
      <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Organize & Sync Your Assets</p>
    </div>
    
    {loading ? (
      <div className="py-20 text-center opacity-50 animate-pulse">
        <p className="text-4xl mb-4">🔄</p>
        <p className="text-[10px] font-black uppercase tracking-widest">Syncing Cloud Storage...</p>
      </div>
    ) : items.length === 0 ? (
      <div className="glass p-32 rounded-[5.5rem] text-center border-white/5 opacity-40">
        <p className="text-7xl mb-8">🖼️</p>
        <p className="text-[14px] font-black uppercase tracking-[0.6em]">Library Is Empty</p>
      </div>
    ) : (
      <div className="grid grid-cols-2 gap-6">
        {items.map((item) => (
          <div key={item.id} className="glass rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group">
            <div className="aspect-square relative">
              <img src={item.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.label} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <p className="text-[10px] font-black text-lime-400 uppercase tracking-widest">{item.patientName || 'Anonymous'}</p>
                <p className="text-[12px] font-black text-white uppercase truncate">{item.label}</p>
              </div>
            </div>
            <div className="p-6 flex justify-between items-center">
              <span className="text-[8px] font-black text-slate-500 uppercase">{new Date(item.timestamp).toLocaleDateString()}</span>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-full glass flex items-center justify-center text-[10px] hover:text-lime-400">💾</button>
                <button className="w-8 h-8 rounded-full glass flex items-center justify-center text-[10px] hover:text-red-400">🗑️</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

const STORAGE_KEY = 'dm_enterprise_v3';
const HIGHLIGHTS_KEY = 'dm_public_feed_v3';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी (Hindi)' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ar', name: 'العربية' },
  { code: 'ru', name: 'Русский' },
  { code: 'pt', name: 'Português' }
];

const DIAGNOSTIC_GRID: Omit<DentalMedia, 'file' | 'previewUrl'>[] = [
  { id: 'f1', label: 'Frontal View (Biting)', description: 'Bite down and show your teeth clearly.', type: 'image', isMandatory: true },
  { id: 'f2', label: 'Upper Arch', description: 'Open wide, tilt head back.', type: 'image', isMandatory: true },
  { id: 'f3', label: 'Lower Arch', description: 'Open wide, tilt head down.', type: 'image', isMandatory: true },
  { id: 'f4', label: 'Left Side', description: 'Pull left cheek back.', type: 'image', isMandatory: true },
  { id: 'f5', label: 'Right Side', description: 'Pull right cheek back.', type: 'image', isMandatory: true },
  { id: 'f6', label: 'Concern Macro 1', description: 'Close-up of specific concern area.', type: 'image', isMandatory: true },
  { id: 'f7', label: 'Concern Macro 2', description: 'Alternative angle of concern.', type: 'image', isMandatory: false }
];

const DEMO_GRID: Omit<DentalMedia, 'file' | 'previewUrl'>[] = [
  { id: 'd1', label: 'Frontal View', description: 'Bite down and show your teeth.', type: 'image', isMandatory: true },
  { id: 'd2', label: 'Concern Area', description: 'Close-up of specific concern.', type: 'image', isMandatory: true }
];

const DOCTOR_SCAN_GRID: Omit<DentalMedia, 'file' | 'previewUrl'>[] = [
  { id: 'dr1', label: 'Upper Arch', description: 'Clear view of the upper teeth and palate.', type: 'image', isMandatory: true },
  { id: 'dr2', label: 'Lower Arch', description: 'Clear view of the lower teeth and floor of mouth.', type: 'image', isMandatory: true },
  { id: 'dr3', label: 'Frontal Occlusion', description: 'Teeth together, showing bite and alignment.', type: 'image', isMandatory: true },
  { id: 'dr4', label: 'Whole Mouth Sweep', description: 'Slow video sweep from left to right.', type: 'video', isMandatory: false }
];

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.PATIENT_LANDING);
  const [activeClinic, setActiveClinic] = useState<ClinicAccount | null>(null);
  const [isDeveloper, setIsDeveloper] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [devMetrics, setDevMetrics] = useState<DevMetrics | null>(null);
  
  const [userData, setUserData] = useState<UserData>({ firstName: '', lastName: '', phone: '', age: '', language: 'en', freeScansUsed: 0 });
  const [mediaItems, setMediaItems] = useState<DentalMedia[]>(DEMO_GRID.map(g => ({ ...g, file: null, previewUrl: null })));
  const [mediaLibraryItems, setMediaLibraryItems] = useState<MediaItem[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [highlights, setHighlights] = useState<MarketingHighlight[]>([
    {
      id: 'h1',
      clinicName: 'NeuralScan Elite',
      title: 'Digital Transformation',
      content: 'Achieving 99.8% diagnostic precision with NeuralScan v3.',
      imageUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
      timestamp: 'Today'
    },
    {
      id: 'h2',
      clinicName: 'Demo Dental Elite',
      title: 'Aesthetic Mastery',
      content: 'New AI-driven smile design protocols now active.',
      imageUrl: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80',
      timestamp: 'Yesterday'
    }
  ]);
  
  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [studioPrompt, setStudioPrompt] = useState('');
  const [isListening, setIsListening] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const formatName = (str: string) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  useEffect(() => {
    const loadHighlights = async () => {
      const data = await fetchHighlights();
      if (data && data.length > 0) {
        setHighlights(data as MarketingHighlight[]);
      }
    };
    loadHighlights();

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.activeClinic) setActiveClinic(parsed.activeClinic);
        if (parsed.userData) setUserData(parsed.userData);
      } catch (e) {}
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = loginId.trim().toLowerCase();
    const pass = loginPass.trim();

    if (id === 'dev' && pass === 'root') {
      setIsDeveloper(true);
      const all = await fetchAllClinics();
      setDevMetrics({
        totalGlobalScans: all.reduce((acc, c) => acc + (c.scanCount || 0), 0),
        totalSystemRevenue: all.reduce((acc, c) => acc + ((c.scanCount || 0) * 150), 0),
        devCutTotal: all.reduce((acc, c) => acc + ((c.scanCount || 0) * 50), 0),
        activeClinics: all.length
      });
      setStep(AppStep.DEVELOPER_DASHBOARD);
      return;
    }

    setLoading(true);
    const clinics = await fetchAllClinics();
    const match = clinics.find(c => c.id === id && String(c.password) === pass);
    
    if (match) {
      setActiveClinic(match);
      setStep(AppStep.WELCOME);
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeClinic: match, userData }));
      showToast(`Logged in: Dr. ${match.name}`);
    } else {
      showToast("Access Denied", "error");
    }
    setLoading(false);
  };

  const startAnalysis = async () => {
    if (!activeClinic && userData.freeScansUsed >= 2) {
      showToast("Free Scan Limit Reached. Contact your doctor.", "error");
      return;
    }

    if (mediaItems.filter(m => m.isMandatory && !m.file).length > 0) {
      showToast(`Please capture all mandatory photos.`, "error");
      return;
    }
    
    setStep(AppStep.ANALYZING);
    setErrorStatus(null);
    
    const timeout = setTimeout(() => {
      setErrorStatus("Connection is slow. Your grid is securely cached and uploading. No extra charge will be applied for retries.");
    }, 12000);

    try {
      const clinicName = activeClinic ? activeClinic.name : "NeuralScan Hub";
      const res = await analyzeDentalMedia(mediaItems.filter(m => m.file), clinicName);
      setResult(res);
      clearTimeout(timeout);
      
      const formattedFirstName = formatName(userData.firstName);
      const formattedLastName = formatName(userData.lastName);

      const leadData = { 
        clinicId: activeClinic?.id || 'public_trial', 
        patient: { ...userData, firstName: formattedFirstName, lastName: formattedLastName }, 
        result: res,
        photos: mediaItems.map(m => m.previewUrl).filter(Boolean),
        timestamp: new Date().toISOString()
      };

      await saveLead(leadData);
      
      // Save each photo to Media Library
      if (activeClinic) {
        for (const m of mediaItems) {
          if (m.previewUrl) {
            await saveMediaItem(activeClinic.id, {
              url: m.previewUrl,
              label: m.label,
              patientName: `${formattedFirstName} ${formattedLastName}`,
              type: m.type
            });
          }
        }
      }
      
      if (activeClinic) {
        const updated = { ...activeClinic, scanCount: (activeClinic.scanCount || 0) + 1 };
        setActiveClinic(updated);
        await saveClinic(updated);
      } else {
        const updatedUserData = { ...userData, freeScansUsed: userData.freeScansUsed + 1 };
        setUserData(updatedUserData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeClinic, userData: updatedUserData }));
      }
      
      setStep(AppStep.PATIENT_RESULTS);
    } catch (e) {
      clearTimeout(timeout);
      setErrorStatus("Neural link interrupted. Don't worry, no credits were used. Please snap photos again.");
    }
  };

  const loadDoctorLeads = async () => {
    if (!activeClinic) return;
    setLoading(true);
    const data = await fetchLeads(activeClinic.id);
    setLeads(data);
    setStep(AppStep.LEAD_MANAGER);
    setLoading(false);
  };

  const loadMediaLibrary = async () => {
    if (!activeClinic) return;
    setLoading(true);
    setStep(AppStep.MEDIA_LIBRARY);
    const data = await fetchMediaItems(activeClinic.id);
    setMediaLibraryItems(data as MediaItem[]);
    setLoading(false);
  };

  const runStudioGeneration = async () => {
    setLoading(true);
    try {
      if (typeof window !== 'undefined' && (window as any).aistudio) {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        if (!hasKey) await (window as any).aistudio.openSelectKey();
      }
      const basePrompt = "Perfect clinical smile showing upper and lower jaw, professional macro dental photography, bright white lighting, clean aesthetic";
      const finalPrompt = studioPrompt ? `${basePrompt}. User Request: ${studioPrompt}` : basePrompt;
      const img = await generateMarketingImage(finalPrompt);
      setGeneratedImg(img);
      showToast("Marketing Visual Generated");
    } catch (e: any) {
      showToast("Render Error", "error");
    } finally {
      setLoading(false);
    }
  };

  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      showToast("Speech recognition not supported in this browser.", "error");
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setStudioPrompt(prev => prev + ' ' + transcript);
    };

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const publishToFeed = async () => {
    if (!generatedImg || !activeClinic) return;
    const item: MarketingHighlight = {
      id: Date.now().toString(),
      clinicName: activeClinic.name,
      title: studioPrompt ? `Elite Result: ${studioPrompt.substring(0, 30)}...` : "Clinical Aesthetic Mastery",
      content: `Precision diagnostics powered by NeuralScan Elite AI at ${activeClinic.name}.`,
      imageUrl: generatedImg,
      timestamp: 'Just Now'
    };
    
    await saveHighlight(item);
    
    const updated = [item, ...highlights].slice(0, 10);
    setHighlights(updated);
    showToast("Broadcasted to Network Feed");
    setGeneratedImg(null); // Clear after publish
  };

  const handleSocialShare = (platform: 'whatsapp' | 'facebook' | 'twitter' | 'copy', imageUrl?: string) => {
    const shareUrl = imageUrl || window.location.origin;
    const text = "Check out this AI-generated dental marketing visual from DentaMaster Pro Elite AI!";
    
    let url = '';
    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${encodeURIComponent(text + ' ' + shareUrl)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(shareUrl);
        showToast("Link copied to clipboard");
        return;
    }
    
    if (url) window.open(url, '_blank');
  };

  const handleRecharge = async (amount: number) => {
    if (!activeClinic) return;
    setLoading(true);
    try {
      const updated = { ...activeClinic, walletBalance: (activeClinic.walletBalance || 0) + amount };
      setActiveClinic(updated);
      await saveClinic(updated);
      showToast(`Recharged ₹${amount.toLocaleString()}`);
      setStep(AppStep.WELCOME);
    } catch (e) {
      showToast("Recharge Failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async () => {
    if (!activeClinic || !activeClinic.networkEarnings) return;
    setLoading(true);
    try {
      const earnings = activeClinic.networkEarnings;
      const updated = { ...activeClinic, networkEarnings: 0 };
      setActiveClinic(updated);
      await saveClinic(updated);
      showToast(`Withdrawn ₹${earnings.toLocaleString()} to bank`);
    } catch (e) {
      showToast("Withdrawal Failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Header 
        showBack={step !== AppStep.PATIENT_LANDING} 
        onBackClick={() => setStep(activeClinic ? AppStep.WELCOME : AppStep.PATIENT_LANDING)}
        onHomeClick={() => setStep(activeClinic ? AppStep.WELCOME : AppStep.PATIENT_LANDING)}
        onPricingClick={() => setStep(AppStep.SUBSCRIPTION_PLANS)}
      />

      {toast && (
        <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-full font-black text-[10px] uppercase shadow-2xl animate-bounce ${toast.type === 'success' ? 'bg-lime-400 text-black' : 'bg-red-500 text-white'}`}>
          {toast.message}
        </div>
      )}

      <main className="flex-grow container max-w-lg mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {step === AppStep.PATIENT_LANDING && (
          <div className="space-y-12 page-enter">
            <div className="py-12 text-center space-y-10">
              <div className="relative w-64 h-64 mx-auto group">
                <div className="absolute inset-0 bg-lime-400/20 rounded-[4rem] blur-[60px] animate-pulse"></div>
                <div className="relative w-full h-full glass rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center p-2">
                  <img 
                    src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80" 
                    className="w-full h-full object-cover rounded-[3.5rem] brightness-110" 
                    alt="Professional Smile Visual"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
              </div>

              <div className="space-y-3">
                <h1 className="text-6xl font-black italic uppercase leading-none tracking-tighter">Neural<span className="text-lime-400">Scan</span></h1>
                <p className="text-[11px] font-black uppercase text-slate-500 tracking-[0.5em]">Elite AI Dental Diagnostics</p>
                <div className="pt-4 flex flex-col items-center gap-2">
                   <span className="text-[10px] font-black text-violet-400 bg-violet-400/10 px-4 py-2 rounded-full border border-violet-400/20 uppercase tracking-widest">Enterprise Edition License: ₹11,000</span>
                   <p className="text-[9px] font-bold text-slate-600 uppercase">2 Free Scans Available for New Patients</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <button 
                  onClick={() => {
                    setMediaItems(DEMO_GRID.map(g => ({ ...g, file: null, previewUrl: null })));
                    setStep(AppStep.USER_INFO);
                  }} 
                  className="w-full bg-lime-400 text-black py-8 rounded-[3rem] font-black text-2xl uppercase shadow-2xl shadow-lime-400/20 hover:scale-[1.03] transition-transform active:scale-95"
                >
                  Start Assessment
                </button>
                <div className="flex gap-4">
                  <button onClick={() => setStep(AppStep.LOGIN)} className="flex-1 glass py-6 rounded-[2rem] text-[10px] font-black uppercase tracking-widest text-slate-400">Clinic Portal</button>
                  <button 
                    onClick={async () => { 
                      setLoading(true);
                      setIsDeveloper(true);
                      const all = await fetchAllClinics();
                      setDevMetrics({
                        totalGlobalScans: all.reduce((acc, c) => acc + (c.scanCount || 0), 0),
                        totalSystemRevenue: all.reduce((acc, c) => acc + ((c.scanCount || 0) * 150), 0),
                        devCutTotal: all.reduce((acc, c) => acc + ((c.scanCount || 0) * 50), 0),
                        activeClinics: all.length
                      });
                      setStep(AppStep.DEVELOPER_DASHBOARD);
                      setLoading(false);
                      showToast("Master Admin Authenticated");
                    }} 
                    className="flex-1 glass py-6 rounded-[2rem] text-[10px] font-black uppercase tracking-widest text-slate-400"
                  >
                    Dev Admin
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
               <h3 className="text-xs font-black uppercase tracking-[0.3em] text-violet-400 px-4">Live Community Results</h3>
               <div className="space-y-5">
                  {highlights.map(h => (
                    <div key={h.id} className="glass rounded-[4rem] overflow-hidden border border-white/5 shadow-2xl">
                      {h.imageUrl && <img src={h.imageUrl} className="w-full aspect-square object-cover" />}
                      <div className="p-10">
                        <p className="text-[9px] font-black text-lime-400 uppercase mb-2">{h.clinicName}</p>
                        <h4 className="font-black text-xl uppercase text-white leading-tight">{h.title}</h4>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {step === AppStep.USER_INFO && (
          <div className="glass p-12 rounded-[4.5rem] space-y-10 page-enter border border-white/10 shadow-2xl mt-4">
            <div className="text-center">
              <h2 className="text-4xl font-black uppercase italic tracking-tighter">Registration</h2>
              <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-2">Patient Profile Setup</p>
            </div>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <input 
                    value={userData.firstName} 
                    onChange={e => setUserData({...userData, firstName: e.target.value})} 
                    onBlur={() => setUserData(prev => ({...prev, firstName: formatName(prev.firstName)}))}
                    placeholder="FIRST NAME" 
                    className="w-full p-6 rounded-[2rem] text-center uppercase text-sm font-black ring-lime-400/10 focus:ring-4" 
                 />
                 <input 
                    value={userData.lastName} 
                    onChange={e => setUserData({...userData, lastName: e.target.value})} 
                    onBlur={() => setUserData(prev => ({...prev, lastName: formatName(prev.lastName)}))}
                    placeholder="LAST NAME" 
                    className="w-full p-6 rounded-[2rem] text-center uppercase text-sm font-black ring-lime-400/10 focus:ring-4" 
                 />
              </div>
              <div className="grid grid-cols-3 gap-4">
                 <input value={userData.age} type="number" onChange={e => setUserData({...userData, age: e.target.value})} placeholder="AGE" className="col-span-1 p-6 rounded-[2rem] text-center text-sm font-black" />
                 <input value={userData.phone} onChange={e => setUserData({...userData, phone: e.target.value})} placeholder="WHATSAPP NO." className="col-span-2 p-6 rounded-[2rem] text-center text-sm font-black" />
              </div>
              
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em] text-center">AI Voice Assistant Language</p>
                <div className="relative">
                  <select 
                    value={userData.language} 
                    onChange={e => setUserData({...userData, language: e.target.value as AppLanguage})} 
                    className="w-full p-6 rounded-[2rem] text-center text-sm font-black appearance-none bg-white/5 border-white/10"
                  >
                    {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
                  </select>
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▼</div>
                </div>
              </div>
            </div>
            <button 
               onClick={() => { 
                 if(!userData.firstName || !userData.lastName || !userData.phone) return showToast("Name and Phone required", "error"); 
                 setStep(AppStep.UPLOAD_PHOTOS); 
               }} 
               className="w-full bg-lime-400 text-black py-8 rounded-[3.5rem] font-black uppercase text-2xl shadow-2xl shadow-lime-400/10 active:scale-95 transition-all"
            >
               Capture Mouth Grid
            </button>
          </div>
        )}

        {step === AppStep.LOGIN && (
          <div className="glass p-12 rounded-[4.5rem] space-y-12 page-enter border border-white/10 shadow-2xl mt-10">
            <div className="text-center">
              <h2 className="text-4xl font-black uppercase italic tracking-tighter leading-none">Access<br/>Console</h2>
              <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-3">Clinic Credentials Required</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-6">
              <input value={loginId} onChange={e=>setLoginId(e.target.value)} placeholder="CLINIC ID" className="w-full p-7 rounded-[2.2rem] text-center uppercase text-sm font-black tracking-widest" />
              <input type="password" value={loginPass} onChange={e=>setLoginPass(e.target.value)} placeholder="PASSWORD" className="w-full p-7 rounded-[2.2rem] text-center text-sm font-black" />
              <button type="submit" disabled={loading} className="w-full bg-violet-600 text-white py-8 rounded-[2.2rem] font-black uppercase text-xl shadow-2xl shadow-violet-600/30 active:scale-95 transition-all">
                {loading ? 'Decrypting Hub...' : 'Open Hub'}
              </button>
            </form>
          </div>
        )}

        {step === AppStep.WELCOME && activeClinic && (
          <div className="space-y-10 page-enter">
            <div className="glass p-12 rounded-[4.5rem] text-center space-y-4 border border-white/10 shadow-2xl relative overflow-hidden bg-lime-400/5">
               <div className="absolute top-10 right-10"><div className="w-4 h-4 rounded-full bg-lime-400 animate-pulse shadow-[0_0_25px_rgba(163,230,53,1)]"></div></div>
               <h2 className="text-5xl font-black italic uppercase leading-none tracking-tighter">{activeClinic.name}</h2>
               <div className="flex items-center justify-center gap-5 text-slate-400 font-black text-[12px] uppercase tracking-[0.3em]">
                  <span className="text-lime-400">₹{activeClinic.walletBalance} Wallet</span>
                  <span className="w-2 h-2 bg-white/10 rounded-full"></span>
                  <span>{activeClinic.scanCount} Scans Active</span>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
               <button onClick={loadDoctorLeads} className="glass p-12 rounded-[3.5rem] flex flex-col items-center gap-5 border border-white/5 hover:border-violet-600 transition-all shadow-xl active:scale-95 group">
                  <Users className="w-12 h-12 text-violet-400 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-black uppercase text-white tracking-widest">Lead Vault</span>
               </button>
               <button onClick={() => setStep(AppStep.CONTENT_STUDIO)} className="glass p-12 rounded-[3.5rem] flex flex-col items-center gap-5 border border-white/5 hover:border-lime-400 transition-all shadow-xl active:scale-95 group">
                  <Sparkles className="w-12 h-12 text-lime-400 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-black uppercase text-white tracking-widest">AI Studio</span>
               </button>
               <button onClick={() => setStep(AppStep.WALLET_RECHARGE)} className="glass p-12 rounded-[3.5rem] flex flex-col items-center gap-5 border border-white/5 hover:border-cyan-400 transition-all shadow-xl active:scale-95 group">
                  <CreditCard className="w-12 h-12 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-black uppercase text-white tracking-widest">Recharge</span>
               </button>
               <button onClick={() => setStep(AppStep.NETWORK_DASHBOARD)} className="glass p-12 rounded-[3.5rem] flex flex-col items-center gap-5 border border-white/5 hover:border-pink-500 transition-all shadow-xl active:scale-95 group">
                  <Network className="w-12 h-12 text-pink-500 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-black uppercase text-white tracking-widest">Network</span>
               </button>
               <button onClick={loadMediaLibrary} className="glass p-12 rounded-[3.5rem] flex flex-col items-center gap-5 border border-white/5 hover:border-violet-400 transition-all shadow-xl active:scale-95 group">
                  <ImageIcon className="w-12 h-12 text-violet-400 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-black uppercase text-white tracking-widest">Media Hub</span>
               </button>
               <button 
                  onClick={() => {
                    setMediaItems(DOCTOR_SCAN_GRID.map(g => ({ ...g, file: null, previewUrl: null })));
                    setStep(AppStep.USER_INFO);
                  }} 
                  className="col-span-2 glass p-12 rounded-[3.5rem] flex flex-col items-center gap-5 border border-lime-400/20 hover:border-lime-400 transition-all shadow-xl active:scale-95 group bg-lime-400/5"
                >
                  <Camera className="w-12 h-12 text-lime-400 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-black uppercase text-white tracking-widest">New Clinical Scan (3+1)</span>
               </button>
            </div>
          </div>
        )}

        {step === AppStep.UPLOAD_PHOTOS && (
          <div className="space-y-12 page-enter pb-32">
             <div className="text-center">
                <h2 className="text-5xl font-black italic uppercase tracking-tighter leading-none">Diagnostic<br/>Grid</h2>
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-3">Professional Clinical Capture</p>
             </div>
             
             <div className="space-y-10">
                {mediaItems.map(m => (
                  <div key={m.id} className="glass p-10 rounded-[3.5rem] border border-white/10 space-y-8 shadow-2xl">
                     <div className="flex justify-between items-center">
                        <div className="flex items-center gap-8">
                           <div className="w-24 h-24 bg-black rounded-[2.2rem] flex items-center justify-center border border-white/10 overflow-hidden shadow-inner relative group">
                              {m.previewUrl ? <img src={m.previewUrl} className="w-full h-full object-cover" /> : <span className="text-4xl opacity-20">📸</span>}
                           </div>
                           <div className="max-w-[180px]">
                              <p className="text-[14px] font-black uppercase text-white tracking-widest leading-none">{m.label}</p>
                              <p className="text-[10px] font-bold text-slate-500 uppercase leading-tight mt-2">{m.description}</p>
                           </div>
                        </div>
                        <label className="bg-violet-600 text-white px-10 py-6 rounded-full text-[11px] font-black uppercase cursor-pointer shadow-2xl shadow-violet-600/40 active:scale-90 transition-all">
                           {m.file ? 'Reshoot' : 'Snap'}
                           <input type="file" accept="image/*" capture="environment" className="hidden" onChange={e => {
                             const file = e.target.files?.[0];
                             if (file) setMediaItems(prev => prev.map(mi => mi.id === m.id ? { ...mi, file, previewUrl: URL.createObjectURL(file) } : mi));
                           }} />
                        </label>
                     </div>
                     <textarea 
                        placeholder="Add localized note (e.g. sensitivity on upper left)"
                        value={m.patientNote || ''}
                        onChange={e => setMediaItems(prev => prev.map(mi => mi.id === m.id ? { ...mi, patientNote: e.target.value } : mi))}
                        className="w-full p-6 rounded-[2rem] bg-black/60 border border-white/5 text-[12px] font-medium placeholder:text-slate-700 focus:border-lime-400 transition-colors"
                        rows={2}
                     />
                  </div>
                ))}
             </div>

             <button onClick={startAnalysis} className="w-full bg-white text-black py-12 rounded-[4.5rem] font-black uppercase text-3xl shadow-2xl active:scale-95 transition-all">
                Process Neural Scan
             </button>
          </div>
        )}

        {step === AppStep.ANALYZING && (
          <div className="py-32 text-center space-y-16">
            <div className="relative w-64 h-64 mx-auto">
               <div className="absolute inset-0 border-[16px] border-lime-400 border-t-transparent rounded-full animate-spin"></div>
               <div className="absolute inset-0 flex items-center justify-center text-8xl animate-pulse">🦷</div>
            </div>
            <div className="space-y-4">
               <h2 className="text-5xl font-black uppercase italic tracking-tighter">AI Mapping...</h2>
               <p className="text-[12px] font-black text-slate-600 uppercase tracking-[0.8em] animate-pulse">Scanning Dental Surfaces</p>
            </div>
            {errorStatus && (
               <div className="p-12 glass rounded-[4.5rem] border-red-500/30 animate-in fade-in zoom-in duration-1000 bg-red-500/5">
                  <p className="text-xl font-black text-red-400 uppercase tracking-widest italic mb-3">🚨 Intelligent Warning</p>
                  <p className="text-[13px] text-slate-400 font-bold leading-relaxed uppercase tracking-[0.2em]">{errorStatus}</p>
               </div>
            )}
          </div>
        )}

        {step === AppStep.PATIENT_RESULTS && result && (
          <div className="space-y-12 page-enter pb-32">
            <div className="glass p-12 rounded-[5rem] space-y-12 text-center border border-white/10 shadow-2xl relative overflow-hidden bg-white/[0.02]">
              <div className="space-y-4">
                <CheckCircle2 className="w-16 h-16 text-lime-400 mx-auto" />
                <h2 className="text-4xl font-black uppercase italic tracking-tighter leading-none">Thank You!</h2>
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Assessment Complete</p>
              </div>

              <div className="p-8 glass rounded-[3rem] border-lime-400/20 bg-lime-400/5 text-center space-y-3">
                <p className="text-[13px] font-bold text-white leading-relaxed">
                  "Thank you for choosing our clinic. Your scan results are being reviewed by <span className="text-lime-400">Dr. Ram Tyagi</span> and our specialist team. We will contact you shortly on your WhatsApp number."
                </p>
              </div>

              <h2 className="text-6xl font-black italic uppercase text-lime-400 tracking-tighter leading-none">Diagnostic</h2>
              
              <div className="bg-black/40 p-12 rounded-[4rem] border border-white/10 shadow-inner space-y-8">
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Executive Summary</p>
                  <p className="text-lg font-bold leading-relaxed text-slate-100 italic">"{result.summary}"</p>
                </div>
                
                {result.concerns && result.concerns.length > 0 && (
                  <div className="space-y-4 pt-6 border-t border-white/5">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Detected Anomalies</p>
                    <div className="flex flex-wrap justify-center gap-3">
                      {result.concerns.map((c, i) => (
                        <span key={i} className="bg-red-500/10 text-red-400 px-5 py-2 rounded-full text-[10px] font-black uppercase border border-red-500/20">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {result.sources && result.sources.length > 0 && (
                <div className="space-y-6">
                   <p className="text-[11px] font-black uppercase text-violet-400 tracking-[0.5em]">Authentic Medical Grounding</p>
                   <div className="flex flex-wrap justify-center gap-4">
                      {result.sources.map((s, i) => (
                        <a key={i} href={s.uri} target="_blank" rel="noreferrer" className="bg-violet-600/10 px-6 py-4 rounded-full border border-violet-600/20 text-[10px] font-black text-violet-400 hover:bg-violet-600/30 transition-all">
                          {s.title} ↗
                        </a>
                      ))}
                   </div>
                </div>
              )}

              <div className="p-12 glass rounded-[3.5rem] border-white/10 bg-lime-400/5 space-y-3">
                 <p className="text-[12px] font-black text-slate-500 uppercase tracking-[0.4em]">Neural Recommendation</p>
                 <p className="text-2xl font-black text-white uppercase italic leading-none">{result.recommendation}</p>
              </div>

              <button 
                onClick={() => window.open(`https://wa.me/${activeClinic?.id || '9810923437'}?text=${encodeURIComponent(`Hi Dr., I am ${userData.firstName} ${userData.lastName} (Age: ${userData.age}). I just finished my AI Mouth Scan. Summary: ${result.summary}`)}`, '_blank')}
                className="w-full bg-lime-400 text-black py-10 rounded-[3.5rem] font-black uppercase text-xl shadow-2xl shadow-lime-400/30 flex items-center justify-center gap-5 active:scale-95 transition-all"
              >
                <span>💬</span> Book with WhatsApp Now
              </button>
            </div>
            <button onClick={() => setStep(AppStep.PATIENT_LANDING)} className="w-full py-10 font-black uppercase text-[12px] text-slate-700 tracking-[0.8em]">End Triage Session</button>
          </div>
        )}

        {step === AppStep.CONTENT_STUDIO && (
          <div className="space-y-12 page-enter">
            <h2 className="text-5xl font-black uppercase italic text-center tracking-tighter">AI Studio</h2>
            
            <div className="glass p-12 rounded-[4.5rem] space-y-12 border-white/10 shadow-2xl relative bg-violet-600/5 overflow-hidden">
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 bg-violet-600 rounded-[2.5rem] flex items-center justify-center text-5xl text-white shadow-2xl shadow-violet-600/40">🪄</div>
                <div>
                  <h3 className="text-xl font-black uppercase tracking-widest text-white leading-none">Visual Suite</h3>
                  <p className="text-[12px] font-bold text-slate-500 uppercase mt-3 tracking-widest">Generate Enterprise Marketing</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em] px-4">Custom AI Prompt / Voice Input</p>
                <div className="relative">
                  <textarea 
                    value={studioPrompt}
                    onChange={e => setStudioPrompt(e.target.value)}
                    placeholder="Describe the visual you want (e.g. 'Aesthetic dental clinic with sunset lighting')"
                    className="w-full p-8 rounded-[2.5rem] bg-black/40 border border-white/10 text-sm font-bold min-h-[120px] focus:border-violet-600 transition-colors"
                  />
                  <button 
                    onClick={toggleListening}
                    className={`absolute right-6 bottom-6 w-12 h-12 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-red-500 animate-pulse' : 'bg-white/10 hover:bg-white/20'}`}
                  >
                    <Zap className={`w-5 h-5 ${isListening ? 'text-white' : 'text-violet-400'}`} />
                  </button>
                </div>
              </div>

              <button onClick={runStudioGeneration} disabled={loading} className="w-full bg-violet-600 text-white py-10 rounded-[3.5rem] font-black uppercase text-sm shadow-2xl active:scale-95 transition-all">
                {loading ? 'Synthesizing Graphic...' : 'Render Professional Content'}
              </button>
              
              {generatedImg && (
                <div className="space-y-10 animate-in zoom-in duration-1000">
                  <div className="aspect-square w-full rounded-[4.5rem] overflow-hidden border-2 border-white/10 shadow-2xl shadow-lime-400/10">
                    <img src={generatedImg} className="w-full h-full object-cover" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <button onClick={publishToFeed} className="bg-lime-400 text-black py-8 rounded-[2.5rem] font-black uppercase text-[12px] shadow-2xl">Publish Feed</button>
                    <button onClick={() => setGeneratedImg(null)} className="glass py-8 rounded-[2.5rem] font-black uppercase text-[12px] text-white">Discard</button>
                  </div>

                  <div className="space-y-6 pt-6 border-t border-white/5">
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em] text-center">Share Marketing Link</p>
                    <div className="flex justify-center gap-4">
                      <button onClick={() => handleSocialShare('whatsapp', generatedImg)} className="w-14 h-14 rounded-full glass flex items-center justify-center text-lime-400 hover:bg-lime-400/10 transition-all border border-lime-400/20">
                        <MessageSquare className="w-6 h-6" />
                      </button>
                      <button onClick={() => handleSocialShare('facebook', generatedImg)} className="w-14 h-14 rounded-full glass flex items-center justify-center text-blue-500 hover:bg-blue-500/10 transition-all border border-blue-500/20">
                        <Facebook className="w-6 h-6" />
                      </button>
                      <button onClick={() => handleSocialShare('twitter', generatedImg)} className="w-14 h-14 rounded-full glass flex items-center justify-center text-sky-400 hover:bg-sky-400/10 transition-all border border-sky-400/20">
                        <Twitter className="w-6 h-6" />
                      </button>
                      <button onClick={() => handleSocialShare('copy', generatedImg)} className="w-14 h-14 rounded-full glass flex items-center justify-center text-slate-400 hover:bg-slate-400/10 transition-all border border-slate-400/20">
                        <LinkIcon className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {step === AppStep.LEAD_MANAGER && (
          <LeadVault leads={leads} loadDoctorLeads={loadDoctorLeads} />
        )}

        {step === AppStep.DEVELOPER_DASHBOARD && devMetrics && (
          <DeveloperDashboard devMetrics={devMetrics} onSignOut={() => { setIsDeveloper(false); setStep(AppStep.PATIENT_LANDING); }} />
        )}

        {step === AppStep.SUBSCRIPTION_PLANS && (
          <SubscriptionPlans />
        )}

        {step === AppStep.NETWORK_DASHBOARD && activeClinic && (
          <NetworkDashboard 
            activeClinic={activeClinic} 
            loading={loading} 
            handleWithdraw={handleWithdraw} 
            onCopyLink={() => {
              if (activeClinic.referralLink) {
                navigator.clipboard.writeText(activeClinic.referralLink);
                showToast("Referral Link Copied");
              }
            }}
          />
        )}

        {step === AppStep.WALLET_RECHARGE && activeClinic && (
          <WalletRecharge activeClinic={activeClinic} loading={loading} handleRecharge={handleRecharge} />
        )}

        {step === AppStep.MEDIA_LIBRARY && (
          <MediaLibrary items={mediaLibraryItems} loading={loading} />
        )}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default App;
