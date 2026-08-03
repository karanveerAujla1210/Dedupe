import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Building2,
  ShieldCheck,
  KeyRound,
  Lock,
  Save,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';

export const WorkspaceSettingsView: React.FC = () => {
  const [tenantName, setTenantName] = useState('AuditPro Enterprise Solutions Ltd');
  const [rbiRegNo, setRbiRegNo] = useState('RBI-NBFC-AUD-99102');
  const [autoApproveScore, setAutoApproveScore] = useState(780);
  const [fovrCeiling, setFovrCeiling] = useState(60);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <SlidersHorizontal className="w-6 h-6 text-indigo-400" />
            Workspace & Policy Configuration
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Global underwriting policy thresholds, debt servicing limits, and workspace encryption keys.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
        {/* Organization Profile */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2 pb-3 border-b border-slate-800">
            <Building2 className="w-4 h-4 text-indigo-400" /> Organization Profile
          </h2>

          <div>
            <label className="block text-slate-400 font-bold mb-1">Registered Tenant Name</label>
            <input
              type="text"
              value={tenantName}
              onChange={(e) => setTenantName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">RBI Registration / License Number</label>
            <input
              type="text"
              value={rbiRegNo}
              onChange={(e) => setRbiRegNo(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 font-mono"
            />
          </div>

          <div className="p-3 bg-indigo-950/20 border border-indigo-500/20 rounded-xl text-indigo-300">
            <p className="font-bold">License Tier: Enterprise Unlimited</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Includes unlimited bank statement parsing, multi-lender keyword matching, and Gemini AI analysis.
            </p>
          </div>
        </div>

        {/* Risk & Policy Thresholds */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2 pb-3 border-b border-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Credit Policy Thresholds
          </h2>

          <div>
            <label className="block text-slate-400 font-bold mb-1">
              Auto-Qualification CIBIL Threshold ({autoApproveScore})
            </label>
            <input
              type="range"
              min="650"
              max="850"
              value={autoApproveScore}
              onChange={(e) => setAutoApproveScore(Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
            <span className="text-[10px] text-slate-500">
              Leads scoring above {autoApproveScore} will automatically qualify for underwriting review.
            </span>
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">
              Maximum Debt Servicing Capacity Ceiling / FOVR ({fovrCeiling}%)
            </label>
            <input
              type="range"
              min="40"
              max="75"
              value={fovrCeiling}
              onChange={(e) => setFovrCeiling(Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
            <span className="text-[10px] text-slate-500">
              Borrowers spending over {fovrCeiling}% of income on loan EMIs will be automatically flagged for rejection.
            </span>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30"
            >
              <Save className="w-4 h-4" />
              <span>{isSaved ? 'Settings Saved!' : 'Save Configuration'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
