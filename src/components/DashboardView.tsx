import React from 'react';
import {
  FileText,
  Users,
  ShieldAlert,
  CheckCircle2,
  TrendingUp,
  UploadCloud,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Search,
  Eye,
  FileSpreadsheet,
  AlertOctagon,
  CreditCard,
  Building2,
} from 'lucide-react';
import { Lead, BankStatement, ViewMode } from '../types';

interface DashboardViewProps {
  leads: Lead[];
  bankStatements: BankStatement[];
  onNavigate: (view: ViewMode) => void;
  onOpenQuickUpload: () => void;
  onOpenNewLead: () => void;
  onSelectStatement: (stmt: BankStatement) => void;
  onSelectLead: (lead: Lead) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  leads,
  bankStatements,
  onNavigate,
  onOpenQuickUpload,
  onOpenNewLead,
  onSelectStatement,
  onSelectLead,
}) => {
  const totalLeads = leads.length;
  const qualifiedLeads = leads.filter((l) => l.status === 'Qualified').length;
  const highRiskCount = bankStatements.filter((s) => s.riskCategory === 'HIGH' || s.status === 'Flagged').length;

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/60 p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Enterprise v3.4 Engine
            </span>
            <span className="text-xs text-slate-400">• Updated 2 mins ago</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-100 tracking-tight">
            Loan Intelligence & Audit Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            AI-powered bank statement forensic underwriting, circular transaction detection, and credit risk analytics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenQuickUpload}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Statement</span>
          </button>
          <button
            onClick={onOpenNewLead}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-slate-700 transition-all"
          >
            <Users className="w-4 h-4 text-emerald-400" />
            <span>New Borrower Lead</span>
          </button>
          <button
            onClick={() => onNavigate('reports')}
            className="flex items-center gap-2 bg-slate-950/80 hover:bg-slate-800 text-indigo-300 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-indigo-500/30 transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>AI Executive PDF</span>
          </button>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Leads */}
        <div
          onClick={() => onNavigate('leads')}
          className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 hover:border-slate-700 transition-all cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Borrower Leads
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-100">1,428</span>
            <span className="flex items-center text-xs font-bold text-emerald-400">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> +12.4%
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">6 pending underwriting credit review</p>
        </div>

        {/* Card 2: Statements Processed */}
        <div
          onClick={() => onNavigate('statements')}
          className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 hover:border-slate-700 transition-all cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Statements Processed
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-100">3,892</span>
            <span className="flex items-center text-xs font-bold text-emerald-400">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> 99.4% Acc.
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Average parsing speed: 1.8 seconds</p>
        </div>

        {/* Card 3: Active Customers & Debt */}
        <div
          onClick={() => onNavigate('customers')}
          className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 hover:border-slate-700 transition-all cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Active Customer Portfolio
            </span>
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-100">842</span>
            <span className="text-xs font-bold text-cyan-400">₹42.8 Cr Debt</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Avg FOVR debt servicing ratio: 34.2%</p>
        </div>

        {/* Card 4: High-Risk Alerts */}
        <div
          onClick={() => onNavigate('statements')}
          className="bg-slate-900 border border-rose-900/40 rounded-2xl p-5 hover:border-rose-700/60 transition-all cursor-pointer group shadow-lg bg-gradient-to-b from-rose-950/20 to-slate-900"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-300 uppercase tracking-wider">
              High-Risk Forensic Flags
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-rose-200">{highRiskCount}</span>
            <span className="flex items-center text-xs font-bold text-rose-400">
              <AlertOctagon className="w-3.5 h-3.5 mr-0.5" /> 3 Critical
            </span>
          </div>
          <p className="text-[11px] text-rose-300/70 mt-2">Circular transfer & bounce spikes detected</p>
        </div>
      </div>

      {/* Middle Section: Statement Volume Chart + Qualification Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Statement Processing Volume Chart (2 Cols) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                Bank Statement Audit Volume Trend
              </h2>
              <p className="text-xs text-slate-400">6-month forensic audit volume vs circular risk flags</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Audited
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Flagged Risk
              </span>
            </div>
          </div>

          {/* Visual Simulated Bar Chart */}
          <div className="mt-6 pt-2 pb-2 h-52 flex items-end justify-between gap-3 sm:gap-6 border-b border-slate-800/80 px-2">
            {[
              { month: 'Sep 2024', audited: 420, flagged: 18, height: '45%' },
              { month: 'Oct 2024', audited: 580, flagged: 24, height: '60%' },
              { month: 'Nov 2024', audited: 710, flagged: 31, height: '75%' },
              { month: 'Dec 2024', audited: 890, flagged: 42, height: '90%' },
              { month: 'Jan 2025', audited: 940, flagged: 28, height: '95%' },
              { month: 'Feb 2025', audited: 652, flagged: 14, height: '68%' },
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative">
                <div className="w-full max-w-[42px] bg-slate-800 rounded-t-lg h-full flex items-end justify-center p-1 relative overflow-hidden group-hover:bg-slate-700/80 transition-all">
                  <div
                    style={{ height: bar.height }}
                    className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-md transition-all relative"
                  >
                    <div
                      style={{ height: `${(bar.flagged / bar.audited) * 100 * 3}%` }}
                      className="absolute bottom-0 inset-x-0 bg-rose-500 opacity-90 rounded-t-sm"
                    />
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-slate-400 group-hover:text-indigo-300">
                  {bar.month}
                </span>
                {/* Tooltip */}
                <div className="absolute -top-12 bg-slate-950 border border-slate-700 text-slate-200 text-[10px] p-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                  <p className="font-bold">{bar.month}</p>
                  <p className="text-indigo-300">Audited: {bar.audited} statements</p>
                  <p className="text-rose-400">Risk Flags: {bar.flagged}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>Average turn-around time: 1.4 minutes / statement</span>
            <button
              onClick={() => onNavigate('statements')}
              className="text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              View Full Audit Stream →
            </button>
          </div>
        </div>

        {/* Lead Conversion & Risk Gauge (1 Col) */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="pb-3 border-b border-slate-800">
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Underwriting Conversion
            </h2>
            <p className="text-xs text-slate-400">Monthly borrower qualification split</p>
          </div>

          <div className="my-6 flex flex-col items-center justify-center">
            {/* Visual Circular Gauge */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.8"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-500"
                  strokeDasharray="72, 100"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-extrabold text-slate-100">72%</span>
                <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wide">
                  Qualified
                </span>
              </div>
            </div>

            <div className="w-full space-y-2 mt-4 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="flex items-center gap-2 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Qualified (Passed FOVR)
                </span>
                <span className="font-bold text-slate-100">{qualifiedLeads}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="flex items-center gap-2 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> In Credit Review
                </span>
                <span className="font-bold text-slate-100">1</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="flex items-center gap-2 text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> High FOVR / Rejected
                </span>
                <span className="font-bold text-slate-100">1</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('analysis')}
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-colors text-center border border-slate-700"
          >
            Open Risk Assessment Engine →
          </button>
        </div>
      </div>

      {/* Bottom Table: Recent Audited Statements & Leads */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
              Recent Bank Statement Audits & Leads
            </h2>
            <p className="text-xs text-slate-400">Live processing queue & forensic verification status</p>
          </div>
          <button
            onClick={() => onNavigate('statements')}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
          >
            View All Statements ({bankStatements.length}) →
          </button>
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <th className="py-3 px-3">Borrower / Customer</th>
                <th className="py-3 px-3">Bank & Account</th>
                <th className="py-3 px-3">Detected Monthly Salary</th>
                <th className="py-3 px-3">Detected EMI Total</th>
                <th className="py-3 px-3">Risk Assessment</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {bankStatements.map((stmt) => (
                <tr key={stmt.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-3">
                    <p className="font-semibold text-slate-100">{stmt.customerName}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{stmt.fileName}</p>
                  </td>
                  <td className="py-3.5 px-3">
                    <p className="font-medium">{stmt.bankName}</p>
                    <p className="text-[11px] text-slate-400 font-mono">A/C: {stmt.accountNumber}</p>
                  </td>
                  <td className="py-3.5 px-3">
                    <p className="font-bold text-emerald-400">₹{stmt.detectedSalary.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-slate-400 truncate max-w-[140px]">
                      {stmt.detectedEmployer}
                    </p>
                  </td>
                  <td className="py-3.5 px-3">
                    <p className="font-bold text-slate-200">₹{stmt.detectedEmiTotal.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-slate-400">
                      {stmt.bouncesCount > 0 ? (
                        <span className="text-rose-400 font-semibold">{stmt.bouncesCount} Bounces</span>
                      ) : (
                        '0 Bounces'
                      )}
                    </p>
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        stmt.riskCategory === 'LOW'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : stmt.riskCategory === 'MODERATE'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {stmt.riskCategory} RISK
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        stmt.status === 'Processed'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : stmt.status === 'Flagged'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-indigo-500/20 text-indigo-300'
                      }`}
                    >
                      {stmt.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button
                      onClick={() => {
                        onSelectStatement(stmt);
                        onNavigate('statement_detail');
                      }}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 ml-auto"
                    >
                      <Eye className="w-3.5 h-3.5" /> View Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
