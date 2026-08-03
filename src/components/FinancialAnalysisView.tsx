import React from 'react';
import {
  BarChart3,
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  Info,
  CheckCircle2,
  Download,
  Sparkles,
  PieChart,
  DollarSign,
  Building,
  CreditCard,
  FileText,
} from 'lucide-react';
import { Customer, AuditFinding, ViewMode } from '../types';

interface FinancialAnalysisViewProps {
  customer: Customer;
  findings: AuditFinding[];
  onNavigate: (view: ViewMode) => void;
  onDownloadPdfReport: () => void;
}

export const FinancialAnalysisView: React.FC<FinancialAnalysisViewProps> = ({
  customer,
  findings,
  onNavigate,
  onDownloadPdfReport,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
              BORROWER ASSESSMENT: {customer.customerId}
            </span>
            <span className="text-xs text-slate-400">• RBI Model v3.2 Verified</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-100">{customer.name} Financial Assessment</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Comprehensive debt serviceability, salary stability index, cash flow velocity, and credit risk score.
          </p>
        </div>

        <button
          onClick={onDownloadPdfReport}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30"
        >
          <Download className="w-4 h-4" />
          <span>Export Credit Memorandum PDF</span>
        </button>
      </div>

      {/* Hero Score Gauge & Financial Health Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Risk Score Gauge Card (5 Cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/80 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-3 right-3 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-[10px] font-bold">
            RECOMMENDED FOR APPROVAL
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Automated AI Underwriting Score
          </span>

          {/* Gauge Graphic */}
          <div className="relative w-44 h-44 my-2 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-400"
                strokeDasharray="86, 100"
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-black text-slate-100 font-mono">{customer.riskScore}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                Out of 900
              </span>
            </div>
          </div>

          <p className="text-sm font-extrabold text-emerald-400 mt-2">GRADE A1 • LOW RISK BORROWER</p>
          <p className="text-xs text-slate-400 max-w-xs mt-1 leading-snug">
            Max Recommended Sanction: <span className="font-bold text-slate-100">₹2,50,00,000</span>
          </p>
        </div>

        {/* Financial Summary Cards (7 Cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Verified Monthly Salary
              </span>
              <p className="text-2xl font-black text-emerald-400">
                ₹{customer.monthlySalary.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Stability Index: 98.4%</span> (Consistent last day of month salary credits)
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Debt Burden Ratio (FOVR)
              </span>
              <p className="text-2xl font-black text-indigo-400">
                {((customer.totalMonthlyEmi / customer.monthlySalary) * 100).toFixed(1)}%
              </p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Active EMIs: ₹{customer.totalMonthlyEmi.toLocaleString('en-IN')}</span> / month
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Employer Credit Profile
              </span>
              <p className="text-base font-extrabold text-slate-100 truncate">{customer.employerName}</p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <span className="font-semibold text-emerald-400">Cat-A Employer Match</span> (Low attrition risk)
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Inward / Outward Bounces
              </span>
              <p className="text-2xl font-black text-emerald-400">0 Bounces</p>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400">
              Zero NACH/ACH debit failures across 6 audited months
            </div>
          </div>
        </div>
      </div>

      {/* Automated Audit Findings List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Automated Forensic Audit Findings
            </h2>
            <p className="text-xs text-slate-400">AI rule engine observations across 342 audited transactions</p>
          </div>
          <span className="text-xs text-indigo-400 font-semibold">{findings.length} Audit Points</span>
        </div>

        <div className="space-y-3">
          {findings.map((fnd) => (
            <div
              key={fnd.id}
              className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                {fnd.severity === 'CRITICAL' ? (
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                ) : fnd.severity === 'WARNING' ? (
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-xs sm:text-sm text-slate-200">{fnd.title}</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400">
                      {fnd.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{fnd.description}</p>
                  <p className="text-[11px] font-mono text-indigo-300 mt-1.5 bg-slate-900/90 p-2 rounded-lg border border-slate-800/80">
                    Evidence: {fnd.evidence}
                  </p>
                </div>
              </div>

              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 self-start ${
                  fnd.severity === 'CRITICAL'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : fnd.severity === 'WARNING'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}
              >
                {fnd.severity}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
