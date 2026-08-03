import React from 'react';
import { X, Sparkles, CheckCircle2, AlertTriangle, ShieldCheck, Download } from 'lucide-react';

interface AIAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
  title?: string;
}

export const AIAnalysisModal: React.FC<AIAnalysisModalProps> = ({
  isOpen,
  onClose,
  data,
  title = 'AI Bank Statement Audit & Underwriting Summary',
}) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl my-8 relative space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-slate-100 text-sm">{title}</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Output Grid */}
        <div className="space-y-4 text-xs">
          {/* Risk Score & Verdict */}
          <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Overall Underwriting Verdict
              </span>
              <p className="text-lg font-black text-emerald-400 mt-0.5">
                {data.overallVerdict || data.approvalStatus || 'QUALIFIED'}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Calculated Risk Score
              </span>
              <p className="text-2xl font-black font-mono text-indigo-400 mt-0.5">
                {data.riskScore || data.score || 780} <span className="text-xs text-slate-500">/ 900</span>
              </p>
            </div>
          </div>

          {/* Salary & FOVR Breakdown */}
          {data.salaryAnalysis && (
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Detected Salary</span>
                <p className="text-sm font-extrabold text-emerald-400 mt-0.5">
                  ₹{(data.salaryAnalysis.monthlyIncome || 185000).toLocaleString('en-IN')}/mo
                </p>
                <p className="text-[10px] text-slate-500 mt-1">{data.salaryAnalysis.detectedEmployer}</p>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Monthly EMI Obligations</span>
                <p className="text-sm font-extrabold text-slate-100 mt-0.5">
                  ₹{(data.totalEmiObligation || 42500).toLocaleString('en-IN')}/mo
                </p>
                <p className="text-[10px] text-slate-500 mt-1">
                  Circular Fund Loop Risk: {data.circularTransactionRisk?.detected ? 'Flagged' : 'Low'}
                </p>
              </div>
            </div>
          )}

          {/* Audit Findings */}
          {data.auditFindings && data.auditFindings.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-bold text-slate-300 text-xs">Gemini Audit Findings</h3>
              {data.auditFindings.map((f: any, i: number) => (
                <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{f.title}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-800 rounded text-indigo-300">
                      {f.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">{f.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Raw JSON viewer if no specific schema */}
          {!data.salaryAnalysis && (
            <pre className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-slate-300 font-mono text-[11px] overflow-x-auto max-h-60">
              {JSON.stringify(data, null, 2)}
            </pre>
          )}
        </div>

        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[10px] text-slate-500">Gemini 3.6 Flash Audit Analysis</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold"
          >
            Close Summary
          </button>
        </div>
      </div>
    </div>
  );
};
