import React from 'react';
import { BookOpen, Search, Megaphone, Globe, Smartphone, Mail, MessageCircle, BarChart3, Briefcase } from 'lucide-react';

const MODULES = [
  { name: "Digital Marketing Overview", icon: <Globe className="w-5 h-5" /> },
  { name: "Basics of Marketing", icon: <Briefcase className="w-5 h-5" /> },
  { name: "Image Creation With AI", icon: <Megaphone className="w-5 h-5 text-purple-400" /> },
  { name: "Video Creation and Editing", icon: <Megaphone className="w-5 h-5 text-purple-400" /> },
  { name: "Text Content & AI Copywriting", icon: <Megaphone className="w-5 h-5 text-purple-400" /> },
  { name: "Domain & Hosting", icon: <Globe className="w-5 h-5" /> },
  { name: "Wordpress", icon: <Globe className="w-5 h-5" /> },
  { name: "Business Website Development", icon: <Globe className="w-5 h-5" /> },
  { name: "Search Engine Optimization (SEO)", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "Google Algorithm", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "Keyword Research", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "Onpage SEO", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "Offpage SEO", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "Technical SEO", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "Local SEO", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "SEO Audit", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "SEO Competitor Analysis", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "Google Search Console", icon: <Search className="w-5 h-5 text-blue-400" /> },
  { name: "Google Analytics", icon: <BarChart3 className="w-5 h-5 text-green-400" /> },
  { name: "Search Engine Marketing (SEM)", icon: <Megaphone className="w-5 h-5 text-orange-400" /> },
  { name: "Search Ads", icon: <Megaphone className="w-5 h-5 text-orange-400" /> },
  { name: "Display Ads", icon: <Megaphone className="w-5 h-5 text-orange-400" /> },
  { name: "Youtube Ads (Video Ads)", icon: <Megaphone className="w-5 h-5 text-orange-400" /> },
  { name: "Google Lead Generation", icon: <Users className="w-5 h-5 text-orange-400" /> },
  { name: "Shopping Ads", icon: <Megaphone className="w-5 h-5 text-orange-400" /> },
  { name: "Local Store Visit Ads", icon: <Megaphone className="w-5 h-5 text-orange-400" /> },
  { name: "Performance Max Campaign", icon: <Megaphone className="w-5 h-5 text-orange-400" /> },
  { name: "Google Tag Manager", icon: <BarChart3 className="w-5 h-5 text-green-400" /> },
  { name: "Remarketing & Conversion", icon: <BarChart3 className="w-5 h-5 text-green-400" /> },
  { name: "PPC Reporting", icon: <BarChart3 className="w-5 h-5 text-green-400" /> },
  { name: "Social Media Optimization (SMO)", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Facebook Page & Group", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Instagram Optimization", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Instagram Growth Hacking", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "LinkedIn Profile & Business Page", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "X Optimization", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "YouTube Channel Optimization", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "YouTube SEO", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "YouTube Monetisation", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Social Media Automation", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Content Calendar", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Facebook Organic Marketing", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Instagram Organic Marketing", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Viral Marketing", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Influencer Marketing", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Social Media Marketing (SMM)", icon: <Smartphone className="w-5 h-5 text-pink-400" /> },
  { name: "Meta Ads", icon: <Megaphone className="w-5 h-5 text-blue-500" /> },
  { name: "Traffic Ads", icon: <Megaphone className="w-5 h-5 text-blue-500" /> },
  { name: "Meta Lead Generation", icon: <Users className="w-5 h-5 text-blue-500" /> },
  { name: "Conversion Ads", icon: <Megaphone className="w-5 h-5 text-blue-500" /> },
  { name: "Pixel & Retargeting", icon: <BarChart3 className="w-5 h-5 text-blue-500" /> },
  { name: "Social Media Ads Reporting", icon: <BarChart3 className="w-5 h-5 text-blue-500" /> },
  { name: "Email Marketing", icon: <Mail className="w-5 h-5 text-yellow-400" /> },
  { name: "Whatsapp Marketing", icon: <MessageCircle className="w-5 h-5 text-green-500" /> },
  { name: "Calling Marketing", icon: <Smartphone className="w-5 h-5" /> },
  { name: "SMS Marketing", icon: <MessageCircle className="w-5 h-5" /> },
  { name: "Online Reputation Management (ORM)", icon: <Briefcase className="w-5 h-5" /> },
  { name: "Funnel", icon: <BarChart3 className="w-5 h-5" /> },
  { name: "Portfolio & Resume Building", icon: <Briefcase className="w-5 h-5" /> },
  { name: "Interview Preparation", icon: <Briefcase className="w-5 h-5" /> },
];

import { Users } from 'lucide-react';

export const MarketingAcademy: React.FC = () => {
  return (
    <div className="space-y-12 page-enter">
      <div className="text-center">
        <div className="inline-block p-4 rounded-full bg-purple-500/10 mb-6">
          <BookOpen className="w-12 h-12 text-purple-500" />
        </div>
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">AI Powered<br/><span className="text-purple-500">Marketing Academy</span></h2>
        <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-4">India's No.1 Digital Marketing School In Hindi</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {MODULES.map((module, i) => (
          <div key={i} className="glass p-6 rounded-[2.5rem] border border-white/5 hover:border-purple-500/30 transition-all group cursor-pointer">
            <div className="mb-4 p-3 rounded-2xl bg-white/5 w-fit group-hover:bg-purple-500/10 transition-colors">
              {module.icon}
            </div>
            <h4 className="text-[13px] font-black uppercase text-white leading-tight tracking-tight group-hover:text-purple-400 transition-colors">
              {module.name}
            </h4>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Module {String(i + 1).padStart(2, '0')}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-purple-500 transition-colors"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-12 glass rounded-[4rem] border-purple-500/20 bg-purple-500/5 text-center space-y-6">
        <h3 className="text-3xl font-black italic uppercase text-white">Certification Course</h3>
        <p className="text-[12px] font-bold text-slate-400 leading-relaxed max-w-md mx-auto">
          Master the latest 60 modules in digital marketing powered by AI. From SEO to Meta Ads, we cover everything to scale your dental practice.
        </p>
        <button className="bg-purple-500 text-white px-12 py-6 rounded-full text-[12px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-purple-500/40 hover:scale-105 transition-transform">
          Enroll Now
        </button>
      </div>
    </div>
  );
};
