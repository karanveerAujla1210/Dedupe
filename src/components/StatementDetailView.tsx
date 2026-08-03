import React, { useState } from 'react';
import {
  FileCheck2,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownLeft,
  Sparkles,
  Download,
  Building,
  Calendar,
  CreditCard,
  ShieldCheck,
  RefreshCw,
  Info,
} from 'lucide-react';
import { BankStatement, Transaction, ViewMode } from '../types';

interface StatementDetailViewProps {
  statement: BankStatement;
  transactions: Transaction[];
  onNavigate: (view: ViewMode) => void;
  onReRunAudit: () => void;
  isAnalyzing: boolean;
}

export const StatementDetailView: React.FC<StatementDetailViewProps> = ({
  statement,
  transactions,
  onNavigate,
  onReRunAudit,
  isAnalyzing,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.amount.toString().includes(searchTerm);

    const matchesCategory = categoryFilter === 'ALL' || tx.category === categoryFilter;
    const matchesType = typeFilter === 'ALL' || tx.type === typeFilter;

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner / Statement Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
              {statement.statementId}
            </span>
            <span className="text-xs text-slate-400">• Uploaded {statement.uploadDate}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-100">{statement.customerName}</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 flex flex-wrap items-center gap-3">
            <span className="font-semibold text-slate-300">{statement.bankName}</span>
            <span>•</span>
            <span className="font-mono text-slate-300">A/C: {statement.accountNumber}</span>
            <span>•</span>
            <span className="text-indigo-300">{statement.period}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            disabled={isAnalyzing}
            onClick={onReRunAudit}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30"
          >
            {isAnalyzing ? (
              <RefreshCw className="w-4 h-4 animate-spin text-indigo-200" />
            ) : (
              <Sparkles className="w-4 h-4 text-amber-300" />
            )}
            <span>{isAnalyzing ? 'Re-Analyzing...' : 'Re-Run AI Forensics'}</span>
          </button>

          <button
            onClick={() => onNavigate('analysis')}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-slate-700 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Risk Score Breakdown</span>
          </button>
        </div>
      </div>

      {/* 4 Forensic Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
            Detected Net Salary
          </span>
          <p className="text-2xl font-extrabold text-emerald-400">
            ₹{statement.detectedSalary.toLocaleString('en-IN')}/mo
          </p>
          <p className="text-[11px] text-slate-400 mt-1 truncate">{statement.detectedEmployer}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
            Total Monthly EMI Obligations
          </span>
          <p className="text-2xl font-extrabold text-slate-100">
            ₹{statement.detectedEmiTotal.toLocaleString('en-IN')}/mo
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            FOVR Ratio:{' '}
            <span className="font-bold text-indigo-300">
              {((statement.detectedEmiTotal / statement.detectedSalary) * 100).toFixed(1)}%
            </span>
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
            NACH / ACH Bounces & Fees
          </span>
          <p className="text-2xl font-extrabold text-slate-100">
            {statement.bouncesCount === 0 ? (
              <span className="text-emerald-400">0 Bounces</span>
            ) : (
              <span className="text-rose-400">{statement.bouncesCount} Bounces</span>
            )}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Penalty Charges: ₹0 Detected</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
            Circular Fund Transfer Risk
          </span>
          <p className="text-2xl font-extrabold text-indigo-400">
            {statement.circularTransfersCount > 0 ? (
              <span className="text-amber-400">{statement.circularTransfersCount} Suspicions</span>
            ) : (
              <span className="text-emerald-400">CLEAR</span>
            )}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            Cash withdrawal ratio: {statement.cashWithdrawalRatio}%
          </p>
        </div>
      </div>

      {/* Transaction Filter Toolbar */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search description, UPI, amount..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All Categories</option>
            <option value="Salary">Salary Credits</option>
            <option value="EMI Payment">EMI Debits</option>
            <option value="UPI Transfer">UPI Transfers</option>
            <option value="Cash Withdrawal">ATM Cash</option>
          </select>

          {/* Credit/Debit Type */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">Credits & Debits</option>
            <option value="CREDIT">Credits Only</option>
            <option value="DEBIT">Debits Only</option>
          </select>
        </div>
      </div>

      {/* Detailed Transaction Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-indigo-400" />
            Audited Ledger Transactions ({filteredTransactions.length})
          </h2>
          <span className="text-xs text-slate-400">Total Audited Window: {statement.period}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <th className="py-3.5 px-4">Txn Date</th>
                <th className="py-3.5 px-4">Narrative / Description</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Balance After</th>
                <th className="py-3.5 px-4 text-right">Forensic Tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-300 font-medium whitespace-nowrap">
                    {tx.date}
                  </td>
                  <td className="py-3.5 px-4 max-w-xs sm:max-w-md">
                    <p className="font-semibold text-slate-100 truncate">{tx.description}</p>
                    {tx.flagReason && (
                      <p className="text-[10px] text-amber-400 mt-0.5 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
                        <span>{tx.flagReason}</span>
                      </p>
                    )}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 bg-slate-800 text-slate-300 border border-slate-700 rounded-lg text-[10px] font-bold">
                      {tx.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`font-extrabold font-mono flex items-center gap-1 ${
                        tx.type === 'CREDIT' ? 'text-emerald-400' : 'text-slate-100'
                      }`}
                    >
                      {tx.type === 'CREDIT' ? '+' : '-'} ₹{tx.amount.toLocaleString('en-IN')}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-300 whitespace-nowrap">
                    ₹{tx.balanceAfter.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    {tx.isSalary && (
                      <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-[10px] font-bold">
                        SALARY CREDIT
                      </span>
                    )}
                    {tx.isEmi && (
                      <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-[10px] font-bold">
                        EMI OBLIGATION
                      </span>
                    )}
                    {tx.isSuspicious && (
                      <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-full text-[10px] font-bold flex items-center gap-1 ml-auto w-fit">
                        <AlertTriangle className="w-3 h-3" /> CIRCULAR SUSPICION
                      </span>
                    )}
                    {!tx.isSalary && !tx.isEmi && !tx.isSuspicious && (
                      <span className="text-[10px] text-slate-500">Standard</span>
                    )}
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
