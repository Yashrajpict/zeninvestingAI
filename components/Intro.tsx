
import React from 'react';

interface IntroProps {
  onStart: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="max-w-4xl mx-auto text-center py-16 px-6 animate-zen">
      <div className="mb-16">
        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
          Invest with <span className="text-[#00d09c]">Zen</span>
        </h1>
        <p className="text-2xl text-slate-400 leading-relaxed max-w-2xl mx-auto font-medium">
          Simplified wealth creation for new earners and seniors. No jargon, just results.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          { 
            title: 'Direct Plans', 
            desc: 'Save on commissions. Every rupee works for you.',
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          },
          { 
            title: 'Safe & Secure', 
            desc: 'AES-256 encryption. Your peace of mind is our priority.',
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          },
          { 
            title: 'AI Advisor', 
            desc: 'Picks tailored to your age and life goals.',
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          }
        ].map((feat, i) => (
          <div key={i} className="p-10 bg-[#0a0a0a] rounded-[2.5rem] border border-white/5 shadow-2xl flex flex-col items-center hover:border-[#00d09c]/30 transition-all duration-500">
            <div className="w-14 h-14 bg-[#00d09c]/10 text-[#00d09c] rounded-2xl flex items-center justify-center mb-6">
              {feat.icon}
            </div>
            <p className="font-black text-white text-xl mb-3">{feat.title}</p>
            <p className="text-sm text-slate-500 leading-relaxed text-center font-medium">{feat.desc}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onStart}
        className="px-16 py-7 bg-[#00d09c] hover:bg-[#00b386] text-black font-black rounded-3xl text-2xl transition-all shadow-[0_20px_60px_-10px_rgba(0,208,156,0.4)] hover:scale-105 active:scale-95"
      >
        Start SIP Now
      </button>
      
      <div className="mt-20 opacity-20">
        <p className="text-xs font-black tracking-[0.4em] text-slate-400 uppercase">AMFI Registered • SEBI Compliant • SECURE</p>
      </div>
    </div>
  );
};

export default Intro;
