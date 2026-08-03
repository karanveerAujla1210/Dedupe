import React, { useState } from 'react';
import {
  UploadCloud,
  FileText,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Sliders,
  Eye,
  RefreshCw,
  FileSpreadsheet,
  Building,
  Calendar,
  X,
  Zap,
} from 'lucide-react';
import { BankStatement, ViewMode } from '../types';

interface StatementUploadViewProps {
  bankStatements: BankStatement[];
  onNavigate: (view: ViewMode) => void;
  onSelectStatement: (stmt: BankStatement) => void;
  onUploadNewStatement: (file: File, pdfPassword?: string) => Promise<void>;
  isUploading: boolean;
}

export const StatementUploadView: React.FC<StatementUploadViewProps> = ({
  bankStatements,
  onNavigate,
  onSelectStatement,
  onUploadNewStatement,
  isUploading,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pdfPassword, setPdfPassword] = useState('');
  const [auditPeriod, setAuditPeriod] = useState('6M');
  const [enableCircularDetection, setEnableCircularDetection] = useState(true);
  const [enableSalaryVerification, setEnableSalaryVerification] = useState(true);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleStartAudit = async () => {
    if (!selectedFile) return;
    await onUploadNewStatement(selectedFile, pdfPassword);
    setSelectedFile(null);
    setPdfPassword('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <UploadCloud className="w-6 h-6 text-indigo-400" />
            Bank Statement Audit & Parsing Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Drag & drop password-protected PDF or Excel bank statements for instant multi-bank AI forensic extraction.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-bold flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 fill-current" /> OCR + RBI Audit Engine
          </span>
        </div>
      </div>

      {/* Main Upload Dropzone & Configuration Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Dropzone Area (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all flex flex-col items-center justify-center min-h-[260px] relative ${
              dragActive
                ? 'border-indigo-500 bg-indigo-500/10 scale-[1.01]'
                : selectedFile
                ? 'border-emerald-500/60 bg-emerald-500/5'
                : 'border-slate-800 hover:border-slate-700 bg-slate-950/60'
            }`}
          >
            <input
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.xlsx,.xls,.csv"
              className="absolute inset-0 opacity-0 cursor-pointer z-10"
            />

            {selectedFile ? (
              <div className="space-y-3 z-20 pointer-events-none">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto shadow-lg shadow-emerald-500/20">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-extrabold text-sm text-slate-100">{selectedFile.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for AI Parsing
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(null);
                  }}
                  className="pointer-events-auto text-xs text-rose-400 hover:text-rose-300 font-semibold underline"
                >
                  Remove & Select Different File
                </button>
              </div>
            ) : (
              <div className="space-y-3 pointer-events-none">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 mx-auto shadow-lg shadow-indigo-600/20">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-200">
                    Drag & Drop Bank Statement PDF / Excel
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Supports HDFC, ICICI, SBI, Axis, Kotak, IndusInd, Bank of Baroda & 50+ Banks
                  </p>
                </div>
                <span className="inline-block px-3 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold border border-slate-700">
                  Browse Files
                </span>
              </div>
            )}
          </div>

          {/* Protected PDF Password Input */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                PDF Password (If Encrypted)
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={pdfPassword}
                  onChange={(e) => setPdfPassword(e.target.value)}
                  placeholder="e.g. PAN or DOB (e.g. ABCDE1234F)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Audit Time Window
              </label>
              <select
                value={auditPeriod}
                onChange={(e) => setAuditPeriod(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="3M">3 Months Audit Window</option>
                <option value="6M">6 Months Audit Window (Standard)</option>
                <option value="12M">12 Months Full Financial Audit</option>
              </select>
            </div>
          </div>

          <button
            disabled={!selectedFile || isUploading}
            onClick={handleStartAudit}
            className={`w-full mt-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
              !selectedFile || isUploading
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
            }`}
          >
            {isUploading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-indigo-300" />
                <span>Running Gemini AI Bank Statement Audit...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Process Bank Statement & Run Forensics</span>
              </>
            )}
          </button>
        </div>

        {/* Right Audit Controls & Toggles (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 pb-3 border-b border-slate-800">
              <Sliders className="w-4 h-4 text-indigo-400" />
              Forensic Rule Engine Parameters
            </h3>

            <div className="space-y-4 mt-4 text-xs">
              <label className="flex items-start gap-3 p-3 bg-slate-950/80 border border-slate-800/80 rounded-xl cursor-pointer hover:border-slate-700 transition-colors">
                <input
                  type="checkbox"
                  checked={enableCircularDetection}
                  onChange={(e) => setEnableCircularDetection(e.target.checked)}
                  className="mt-0.5 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
                />
                <div>
                  <span className="font-bold text-slate-200 block">Detect Circular Fund Loops</span>
                  <span className="text-[11px] text-slate-400">
                    Flag rapid round-trip transactions between related accounts or UPI handles.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-slate-950/80 border border-slate-800/80 rounded-xl cursor-pointer hover:border-slate-700 transition-colors">
                <input
                  type="checkbox"
                  checked={enableSalaryVerification}
                  onChange={(e) => setEnableSalaryVerification(e.target.checked)}
                  className="mt-0.5 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
                />
                <div>
                  <span className="font-bold text-slate-200 block">Automated Salary & Employer Match</span>
                  <span className="text-[11px] text-slate-400">
                    Validate recurring CMS/NEFT credits against employer entity master.
                  </span>
                </div>
              </label>

              <div className="p-3.5 bg-indigo-950/30 border border-indigo-500/20 rounded-xl text-[11px] text-indigo-300">
                <p className="font-semibold text-indigo-200">RBI Compliance Rule Set v2025.2 Active</p>
                <p className="text-slate-400 mt-1 leading-relaxed">
                  Automatic identification of NACH/ACH EMI bounce penalties, cash withdrawal ratios, and multi-lender liability matching.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 text-center">
            🔒 Bank statements processed in encrypted ephemeral memory.
          </div>
        </div>
      </div>

      {/* Recent Upload Queue Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
            Recent Statement Upload Queue
          </h2>
          <span className="text-xs text-slate-400">Total Audited Statements: {bankStatements.length}</span>
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold">
                <th className="py-3 px-3">Statement & Borrower</th>
                <th className="py-3 px-3">Bank & Account</th>
                <th className="py-3 px-3">Period</th>
                <th className="py-3 px-3">Detected Salary</th>
                <th className="py-3 px-3">Detected EMI Total</th>
                <th className="py-3 px-3">Risk Category</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {bankStatements.map((stmt) => (
                <tr key={stmt.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-3">
                    <p className="font-bold text-slate-100">{stmt.fileName}</p>
                    <p className="text-[11px] text-indigo-400 font-semibold">{stmt.customerName}</p>
                  </td>
                  <td className="py-3.5 px-3">
                    <p className="font-medium text-slate-200">{stmt.bankName}</p>
                    <p className="text-[11px] font-mono text-slate-400">A/C: {stmt.accountNumber}</p>
                  </td>
                  <td className="py-3.5 px-3 text-slate-300 font-medium">{stmt.period}</td>
                  <td className="py-3.5 px-3 font-bold text-emerald-400">
                    ₹{stmt.detectedSalary.toLocaleString('en-IN')}/mo
                  </td>
                  <td className="py-3.5 px-3 font-bold text-slate-200">
                    ₹{stmt.detectedEmiTotal.toLocaleString('en-IN')}/mo
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                        stmt.riskCategory === 'LOW'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : stmt.riskCategory === 'MODERATE'
                          ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                          : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {stmt.riskCategory} RISK
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button
                      onClick={() => {
                        onSelectStatement(stmt);
                        onNavigate('statement_detail');
                      }}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg text-xs transition-colors inline-flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> Detailed Audit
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
