
import React from 'react';
import { FundRecommendation, UserProfile, FundDetail } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ResultProps {
  recommendation: FundRecommendation;
  profile: UserProfile;
  onReset: () => void;
  onConfirm: () => void;
}

const FundCard: React.FC<{ fund: FundDetail }> = ({ fund }) => (
  <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-10 hover:border-[#00d09c]/40 transition-all duration-500 group relative">
    <div className="flex justify-between items-start mb-8">
      <div>
        <span className="text-[10px] text-[#00d09c] font-black uppercase tracking-[0.3em]">{fund.category}</span>
        <h4 className="text-2xl font-black text-white mt-2 group-hover:text-[#00d09c] transition-colors leading-tight">{fund.name}</h4>
      </div>
      <div className="text-right">
        <span className="text-3xl font-black text-white">{fund.expectedReturns}%</span>
        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Expected</span>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-6 mb-10 bg-black/40 p-6 rounded-3xl border border-white/5">
      <div>
        <span className="block text-[9px] text-slate-600 uppercase font-black tracking-widest mb-2">NAV</span>
        <span className="text-lg font-bold text-white">₹{fund.currentNav}</span>
      </div>
      <div>
        <span className="block text-[9px] text-slate-600 uppercase font-black tracking-widest mb-2">1Y High</span>
        <span className="text-lg font-bold text-[#00d09c]">₹{fund.oneYearHigh}</span>
      </div>
      <div>
        <span className="block text-[9px] text-slate-600 uppercase font-black tracking-widest mb-2">1Y Low</span>
        <span className="text-lg font-bold text-rose-500">₹{fund.oneYearLow}</span>
      </div>
    </div>

    <p className="text-slate-400 text-sm leading-relaxed mb-10 font-medium">{fund.explanation}</p>
    
    <div className="flex flex-wrap gap-2">
      {fund.pros.map((pro, idx) => (
        <span key={idx} className="text-[10px] px-4 py-2 bg-[#00d09c]/5 text-[#00d09c] rounded-xl font-black border border-[#00d09c]/10">✓ {pro}</span>
      ))}
    </div>
  </div>
);

const ResultView: React.FC<ResultProps> = ({ recommendation, profile, onReset, onConfirm }) => {
  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}`;
  const finalBalance = recommendation.potentialGrowth[recommendation.potentialGrowth.length - 1].balance;

  return (
    <div className="max-w-6xl mx-auto space-y-16 animate-zen">
      <div className="bg-[#0a0a0a] p-10 md:p-16 rounded-[4rem] border border-white/5 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#00d09c]/10 blur-[120px] rounded-full"></div>
        
        <div className="relative z-10 lg:grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-slate-600 text-[10px] font-black uppercase tracking-[0.5em] mb-6">Strategy Analysis</h2>
              <h3 className="text-6xl font-black text-white leading-tight tracking-tighter">Your Future Value</h3>
            </div>

            <p className="text-xl text-slate-400 leading-relaxed font-medium border-l-4 border-[#00d09c] pl-8">
              {recommendation.summary}
            </p>

            <div className="bg-white text-black p-10 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(255,255,255,0.1)]">
              <span className="block text-[10px] text-slate-500 uppercase font-black tracking-widest mb-3">Projected Wealth</span>
              <span className="text-5xl font-black">{formatCurrency(finalBalance)}</span>
              <span className="block mt-4 text-xs font-bold text-slate-400 italic">Target achieved in {profile.durationYears} years</span>
            </div>
          </div>

          <div className="lg:col-span-7 h-[500px] flex flex-col bg-black/60 rounded-[3.5rem] p-10 border border-white/5">
            <h4 className="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em] mb-10 text-center">Compound Growth Model</h4>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={recommendation.potentialGrowth}>
                <defs>
                  <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d09c" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#00d09c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10, fontWeight: 900}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050505', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                  itemStyle={{ color: '#00d09c', fontWeight: 900 }}
                  labelStyle={{ display: 'none' }}
                  formatter={(v: number) => [formatCurrency(v), 'Value']}
                />
                <Area type="monotone" dataKey="balance" stroke="#00d09c" strokeWidth={6} fill="url(#growthGrad)" animationDuration={2500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recommendation.funds.map((fund, i) => <FundCard key={i} fund={fund} />)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button onClick={onReset} className="py-7 bg-white/5 text-white font-black rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all text-xl">Refine Plan</button>
          <button onClick={onConfirm} className="py-7 bg-[#00d09c] text-black font-black rounded-[2.5rem] shadow-[0_20px_50px_-10px_rgba(0,208,156,0.3)] hover:bg-[#00b386] transition-all text-xl">Set Up Autopay</button>
      </div>
    </div>
  );
};

export default ResultView;
