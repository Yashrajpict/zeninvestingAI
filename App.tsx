
import React, { useState, useEffect } from 'react';
import Intro from './components/Intro';
import InvestmentForm from './components/InvestmentForm';
import ResultView from './components/ResultView';
import PaymentView from './components/PaymentView';
import { getInvestmentRecommendation } from './services/geminiService';
import { AppState, UserProfile, RiskLevel } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    step: 'intro',
    profile: {
      age: 25,
      monthlySavings: 5000,
      riskComfort: RiskLevel.MEDIUM,
      durationYears: 5,
      goal: 'Wealth Creation'
    },
    recommendation: null
  });

  const [loadingMsg, setLoadingMsg] = useState("Analyzing market trends...");

  useEffect(() => {
    if (state.step === 'loading') {
      const msgs = ["Scanning historical performance...", "Evaluating risk profiles...", "Crafting your blueprint...", "Finalizing picks..."];
      let i = 0;
      const t = setInterval(() => { setLoadingMsg(msgs[i++ % msgs.length]); }, 2000);
      return () => clearInterval(t);
    }
  }, [state.step]);

  const handleFormSubmit = async (profile: UserProfile) => {
    setState(s => ({ ...s, step: 'loading', profile }));
    try {
      const rec = await getInvestmentRecommendation(profile, state.selectedFundType);
      setState(s => ({ ...s, step: 'result', recommendation: rec }));
    } catch (e) {
      alert("Consultation failed. Reconnecting...");
      setState(s => ({ ...s, step: 'form' }));
    }
  };

  const reset = () => setState({
    step: 'intro',
    profile: { age: 25, monthlySavings: 5000, riskComfort: RiskLevel.MEDIUM, durationYears: 5, goal: 'Wealth Creation' },
    recommendation: null
  });

  const navigate = (step: AppState['step']) => setState(s => ({ ...s, step }));

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="w-full px-10 py-6 flex justify-between items-center bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="flex items-center space-x-4 cursor-pointer" onClick={reset}>
          <div className="w-10 h-10 bg-[#00d09c] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(0,208,156,0.4)]">
             <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          </div>
          <span className="text-2xl font-black text-white tracking-tighter uppercase">ZenInvesting</span>
        </div>
        <div className="hidden md:flex items-center space-x-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
          <button onClick={() => navigate('mutual-funds')} className="hover:text-white transition-colors">Mutual Funds</button>
          <button onClick={() => navigate('stocks')} className="hover:text-white transition-colors">Terminal</button>
          <button onClick={() => navigate('help')} className="hover:text-white transition-colors">Academy</button>
          <button onClick={() => navigate('auth')} className="px-8 py-3 bg-[#00d09c] text-black rounded-xl hover:bg-[#00b386] transition-all">Login</button>
        </div>
      </nav>

      <main className="flex-grow container mx-auto px-6 py-12 flex flex-col justify-center max-w-7xl">
        {state.step === 'intro' && <Intro onStart={() => navigate('form')} />}
        {state.step === 'form' && <InvestmentForm onSubmit={handleFormSubmit} />}
        {state.step === 'loading' && (
          <div className="flex flex-col items-center py-32 animate-zen">
            <div className="w-24 h-24 border-8 border-white/5 border-t-[#00d09c] rounded-full animate-spin mb-10 shadow-[0_0_30px_rgba(0,208,156,0.2)]"></div>
            <h3 className="text-2xl font-black text-white mb-2 tracking-tight">{loadingMsg}</h3>
            <p className="text-slate-600 font-black uppercase tracking-[0.4em] text-[10px]">Your advisor is hard at work</p>
          </div>
        )}
        {state.step === 'result' && state.recommendation && (
          <ResultView recommendation={state.recommendation} profile={state.profile} onReset={() => navigate('form')} onConfirm={() => navigate('payment')} />
        )}
        {state.step === 'payment' && state.recommendation && (
          <PaymentView profile={state.profile} recommendation={state.recommendation} onSuccess={() => navigate('success')} onCancel={() => navigate('result')} />
        )}
        {state.step === 'success' && (
          <div className="max-w-xl mx-auto py-32 text-center animate-zen">
             <div className="w-24 h-24 bg-[#00d09c] rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-[0_0_60px_rgba(0,208,156,0.3)]">
                <svg className="w-12 h-12 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" d="M5 13l4 4L19 7" /></svg>
             </div>
             <h2 className="text-6xl font-black text-white mb-6 tracking-tighter">Zen Mode: ON</h2>
             <p className="text-xl text-slate-500 mb-12 font-medium">Your journey to financial freedom has begun.</p>
             <button onClick={reset} className="px-12 py-5 bg-white text-black font-black rounded-2xl hover:bg-slate-200 transition-all text-lg">Enter Dashboard</button>
          </div>
        )}
        {state.step === 'mutual-funds' && (
          <div className="py-20 animate-zen">
             <h2 className="text-5xl font-black mb-4">Categories</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                {['Equity', 'Debt', 'Index', 'Hybrid'].map(c => (
                  <div key={c} className="p-10 bg-[#0a0a0a] rounded-[3rem] border border-white/5 hover:border-[#00d09c]/40 cursor-pointer group" onClick={() => { setState(s => ({ ...s, selectedFundType: c })); navigate('form'); }}>
                     <h3 className="text-3xl font-black group-hover:text-[#00d09c] transition-colors mb-2">{c} Funds</h3>
                     <p className="text-slate-500 text-sm">Targeted {c.toLowerCase()} investments for your specific profile.</p>
                  </div>
                ))}
             </div>
          </div>
        )}
      </main>

      <footer className="w-full py-12 border-t border-white/5">
        <div className="container mx-auto px-10 flex flex-col md:flex-row items-center justify-between text-slate-600 text-[10px] font-black uppercase tracking-widest">
          <p>© 2024 ZENINVESTING. FIND YOUR FINANCIAL CALM.</p>
          <div className="flex space-x-10 mt-6 md:mt-0">
            <span className="flex items-center space-x-2"><span className="w-2 h-2 bg-[#00d09c] rounded-full"></span><span>SSL SECURE</span></span>
            <span>AMFI REGISTERED</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
