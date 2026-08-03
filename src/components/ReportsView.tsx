import React, { useState } from 'react';
import {
  PieChart,
  FileText,
  Download,
  Calendar,
  Sparkles,
  FileSpreadsheet,
  CheckCircle2,
  Clock,
  Send,
  Plus,
} from 'lucide-react';
import { GeneratedReport } from '../types';

interface ReportsViewProps {
  reports: GeneratedReport[];
  onGenerateReport: (type: string, format: 'PDF' | 'XLSX') => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ reports, onGenerateReport }) => {
  const [selectedType, setSelectedType] = useState('Bank Statement Forensic');
  const [selectedFormat, setSelectedFormat] = useState<'PDF' | 'XLSX'>('PDF');

  const reportCategories = [
    {
      title: 'Bank Statement Forensic Summary',
      desc: 'Detailed breakdown of salary credits, EMI liabilities, circular fund loop suspicions, and cash velocity.',
      icon: FileText,
      badge: 'Most Popular',
    },
    {
      title: 'Lead Underwriting & FOVR Report',
      desc: 'Portfolio level lead status, credit risk distribution, approved sanction ceilings, and rejection reasons.',
      icon: PieChart,
      badge: 'Credit Committee',
    },
    {
      title: 'Salary Stability & Employer Audit',
      desc: 'Employer verification matching, salary continuity checks, and tax deduction (TDS) consistency.',
      icon: FileSpreadsheet,
      badge: 'Payroll Verification',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <PieChart className="w-6 h-6 text-indigo-400" />
            Reporting & Forensic Export Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Generate executive credit committee memorandums, RBI forensic audit compliance sheets, and Excel dumps.
          </p>
        </div>
      </div>

      {/* Report Generator Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reportCategories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {cat.badge}
                  </span>
                </div>
                <h2 className="font-bold text-slate-100 text-sm">{cat.title}</h2>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{cat.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => onGenerateReport(cat.title, 'PDF')}
                  className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/20"
                >
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
                <button
                  onClick={() => onGenerateReport(cat.title, 'XLSX')}
                  className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 border border-slate-700"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> Excel
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Generated Reports History Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-400" />
            Recently Generated Audit Exports
          </h2>
          <span className="text-xs text-slate-400">{reports.length} Reports Ready</span>
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold">
                <th className="py-3 px-3">Report File Name</th>
                <th className="py-3 px-3">Report Type</th>
                <th className="py-3 px-3">Generated By</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Format & Size</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {reports.map((rep) => (
                <tr key={rep.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-3 font-bold text-slate-100 font-mono">{rep.reportName}</td>
                  <td className="py-3.5 px-3 text-slate-300 font-medium">{rep.type}</td>
                  <td className="py-3.5 px-3 text-slate-400">{rep.generatedBy}</td>
                  <td className="py-3.5 px-3 text-slate-400">{rep.date}</td>
                  <td className="py-3.5 px-3">
                    <span className="px-2 py-0.5 bg-slate-800 text-indigo-300 rounded font-mono font-bold text-[10px] mr-2">
                      {rep.format}
                    </span>
                    <span className="text-slate-400 text-[11px]">{rep.fileSize}</span>
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg text-xs transition-colors inline-flex items-center gap-1 border border-slate-700">
                      <Download className="w-3.5 h-3.5" /> Download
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
