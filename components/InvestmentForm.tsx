
import React, { useState } from 'react';
import { UserProfile, RiskLevel } from '../types';

interface FormProps {
  onSubmit: (profile: UserProfile) => void;
}

const InvestmentForm: React.FC<FormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<UserProfile>({
    age: 25,
    monthlySavings: 5000,
    riskComfort: RiskLevel.MEDIUM,
    durationYears: 5,
    goal: 'Wealth Creation'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#0a0a0a] p-8 md:p-16 rounded-[3.5rem] shadow-2xl border border-white/5 animate-zen">
      <h2 className="text-4xl font-black text-white mb-12 tracking-tight">Your Profile</h2>
      
      <form onSubmit={handleSubmit} className="space-y-12">
        <div>
          <div className="flex justify-between items-center mb-6">
            <label className="text-lg font-bold text-slate-400 uppercase tracking-widest">Age</label>
            <span className="px-5 py-2 bg-[#00d09c]/10 text-[#00d09c] font-black rounded-xl text-2xl border border-[#00d09c]/20">{formData.age}</span>
          </div>
          <input
            type="range"
            min="18"
            max="80"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
            className="w-full h-3 bg-white/5 rounded-lg appearance-none cursor-pointer accent-[#00d09c]"
          />
        </div>

        <div>
          <label className="block text-lg font-bold text-slate-400 uppercase tracking-widest mb-6">Monthly SIP</label>
          <div className="relative">
            <span className="absolute left-8 top-1/2 -translate-y-1/2 text-4xl font-black text-slate-600">₹</span>
            <input
              type="number"
              value={formData.monthlySavings}
              onChange={(e) => setFormData({ ...formData, monthlySavings: parseInt(e.target.value) || 0 })}
              className="w-full pl-16 pr-8 py-7 bg-white/5 border border-white/5 rounded-[2.5rem] focus:border-[#00d09c]/50 text-5xl font-black text-white transition-all outline-none"
              placeholder="5000"
            />
          </div>
        </div>

        <div>
          <label className="block text-lg font-bold text-slate-400 uppercase tracking-widest mb-6">Risk Comfort</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { level: RiskLevel.LOW, label: 'Safety', icon: '🛡️' },
              { level: RiskLevel.MEDIUM, label: 'Balanced', icon: '⚖️' },
              { level: RiskLevel.HIGH, label: 'Growth', icon: '🚀' }
            ].map((option) => (
              <button
                key={option.level}
                type="button"
                onClick={() => setFormData({ ...formData, riskComfort: option.level })}
                className={`flex flex-col items-center justify-center p-8 rounded-[2.5rem] border-2 transition-all duration-300 ${
                  formData.riskComfort === option.level
                    ? 'border-[#00d09c] bg-[#00d09c]/10 text-white shadow-[0_10px_30px_-10px_rgba(0,208,156,0.2)]'
                    : 'border-white/5 bg-white/5 text-slate-500 hover:border-white/10'
                }`}
              >
                <span className="text-4xl mb-4">{option.icon}</span>
                <span className="font-black text-xs tracking-[0.2em] uppercase">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-7 bg-[#00d09c] hover:bg-[#00b386] text-black font-black rounded-[2.5rem] text-2xl shadow-2xl transition-all"
        >
          See Recommendations
        </button>
      </form>
    </div>
  );
};

export default InvestmentForm;
