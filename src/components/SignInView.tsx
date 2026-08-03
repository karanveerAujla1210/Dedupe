import React from 'react';
import { Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { UserPersona } from '../types';

interface SignInViewProps {
  personas: UserPersona[];
  onSelectPersona: (persona: UserPersona) => void;
  onEnterApp: () => void;
}

export const SignInView: React.FC<SignInViewProps> = ({
  personas,
  onSelectPersona,
  onEnterApp,
}) => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -top-20 -left-20" />
      <div className="absolute w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none -bottom-20 -right-20" />

      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl relative z-10 text-center space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center justify-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white shadow-xl shadow-indigo-500/25 mb-3">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-slate-100 tracking-tight">
            Audit<span className="text-indigo-400">Pro</span> Enterprise
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Banking Compliance, Loan Intelligence & Bank Statement Audit System
          </p>
        </div>

        {/* Select Persona Section */}
        <div className="text-left space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Select Active Officer Persona to Enter
          </label>

          <div className="space-y-2">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  onSelectPersona(p);
                  onEnterApp();
                }}
                className="w-full p-3.5 bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-slate-900 rounded-xl flex items-center justify-between text-left transition-all group"
              >
                <div className="flex items-center gap-3">
                  <img src={p.avatar} alt={p.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/30" />
                  <div>
                    <h3 className="font-bold text-slate-200 text-xs group-hover:text-indigo-300">{p.name}</h3>
                    <p className="text-[11px] text-indigo-400 font-medium">{p.role}</p>
                    <p className="text-[10px] text-slate-500">{p.department}</p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <span>🔒 RBI Regulatory Security Active</span>
          <span>v3.4 Production</span>
        </div>
      </div>
    </div>
  );
};
