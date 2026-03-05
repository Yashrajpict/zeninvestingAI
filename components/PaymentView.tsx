
import React, { useState } from 'react';
import { UserProfile, FundRecommendation } from '../types';

interface PaymentViewProps {
  profile: UserProfile;
  recommendation: FundRecommendation;
  onSuccess: () => void;
  onCancel: () => void;
}

const PaymentView: React.FC<PaymentViewProps> = ({ profile, recommendation, onSuccess, onCancel }) => {
  const [processing, setProcessing] = useState(false);
  const selectedFund = recommendation.funds[0];

  const handlePay = () => {
    setProcessing(true);
    setTimeout(onSuccess, 3000);
  };

  if (processing) {
    return (
      <div className="max-w-md mx-auto py-32 text-center animate-pulse">
        <div className="w-24 h-24 bg-[#00d09c]/10 rounded-full flex items-center justify-center mx-auto mb-10 border-4 border-[#00d09c]/20">
           <svg className="w-12 h-12 text-[#00d09c] animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
           </svg>
        </div>
        <h2 className="text-3xl font-black text-white mb-4">Verifying Secure Link...</h2>
        <p className="text-slate-600 font-black uppercase tracking-[0.4em] text-[10px]">Bank Verification In Progress</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-[#0a0a0a] rounded-[4rem] border border-white/5 overflow-hidden shadow-2xl animate-zen">
      <div className="p-12">
        <div className="flex items-center justify-between mb-12">
          <button onClick={onCancel} className="text-slate-600 hover:text-white transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">Setup SIP Mandate</span>
          <div className="w-8"></div>
        </div>

        <div className="bg-white/5 p-8 rounded-[2rem] mb-12 border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <span className="text-slate-400 font-medium">Monthly SIP</span>
            <span className="text-3xl font-black text-white">₹{profile.monthlySavings.toLocaleString('en-IN')}</span>
          </div>
          <div className="pt-6 border-t border-white/5 flex justify-between items-center">
            <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest">Selected Fund</span>
            <span className="text-[#00d09c] font-black text-sm">{selectedFund.name}</span>
          </div>
        </div>

        <div className="space-y-4 mb-12">
          <label className="block text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">Payment Method</label>
          {[
            { label: 'UPI (GPay / PhonePe)', icon: '⚡' },
            { label: 'Bank E-Mandate', icon: '🏦' }
          ].map((m, i) => (
            <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-between hover:bg-white/10 cursor-pointer transition-all">
              <div className="flex items-center space-x-5">
                <span className="text-3xl">{m.icon}</span>
                <span className="text-white font-black">{m.label}</span>
              </div>
              <div className="w-6 h-6 rounded-full border-4 border-slate-800"></div>
            </div>
          ))}
        </div>

        <button onClick={handlePay} className="w-full py-7 bg-[#00d09c] text-black font-black rounded-[2.5rem] shadow-2xl hover:bg-[#00b386] transition-all text-2xl mb-6">
          Authorize ₹{profile.monthlySavings}
        </button>
        <p className="text-center text-[9px] text-slate-700 font-black uppercase tracking-[0.3em]">Institutional Grade Encryption • 100% Secure</p>
      </div>
    </div>
  );
};

export default PaymentView;
