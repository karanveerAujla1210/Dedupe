import React, { useState } from 'react';
import {
  UserCheck,
  Search,
  ShieldCheck,
  CreditCard,
  Building,
  Phone,
  Mail,
  FileText,
  Smartphone,
  Download,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Lock,
  Plus,
  BarChart2,
} from 'lucide-react';
import { Customer, ViewMode } from '../types';

interface CustomersViewProps {
  customers: Customer[];
  selectedCustomer: Customer;
  onSelectCustomer: (cust: Customer) => void;
  onNavigate: (view: ViewMode) => void;
  onOpenQuickUpload: () => void;
}

export const CustomersView: React.FC<CustomersViewProps> = ({
  customers,
  selectedCustomer,
  onSelectCustomer,
  onNavigate,
  onOpenQuickUpload,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'loans' | 'identifiers' | 'documents'>('overview');

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.panNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.employerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-indigo-400" />
            Customer Directory & 360 Profile
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete borrower profile, active bank liabilities, extracted UPI handles, and forensic document records.
          </p>
        </div>

        <button
          onClick={onOpenQuickUpload}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30"
        >
          <FileText className="w-4 h-4" />
          <span>Upload Customer Statement</span>
        </button>
      </div>

      {/* Main Dual Layout: Left Directory List + Right Customer Deep View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Customer List Sidebar (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search customers or PAN..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {filteredCustomers.map((cust) => {
                const isSelected = cust.id === selectedCustomer.id;
                return (
                  <div
                    key={cust.id}
                    onClick={() => onSelectCustomer(cust)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600/15 border-indigo-500 shadow-md shadow-indigo-600/20'
                        : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-xs text-slate-100">{cust.name}</h3>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{cust.panNumber}</p>
                      </div>
                      <span
                        className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                          cust.riskCategory === 'LOW'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : cust.riskCategory === 'MEDIUM'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {cust.riskCategory} RISK
                      </span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Salary: ₹{cust.monthlySalary.toLocaleString('en-IN')}</span>
                      <span className="font-semibold text-slate-300">{cust.activeLoansCount} Active Loans</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Deep Customer Profile (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main Info Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-indigo-500/30 shrink-0">
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-extrabold text-slate-100">{selectedCustomer.name}</h2>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      VERIFIED BORROWER
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                    <span className="font-mono text-indigo-300">PAN: {selectedCustomer.panNumber}</span>
                    <span>•</span>
                    <span className="font-mono">{selectedCustomer.aadhaarMasked}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Building className="w-3.5 h-3.5 text-slate-500" /> {selectedCustomer.employerName}
                    </span>
                  </p>
                </div>
              </div>

              {/* Risk Gauge Card */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-center gap-4 min-w-[200px]">
                <div className="text-center">
                  <span
                    className={`text-2xl font-black font-mono ${
                      selectedCustomer.riskScore >= 750
                        ? 'text-emerald-400'
                        : selectedCustomer.riskScore >= 600
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {selectedCustomer.riskScore}
                  </span>
                  <span className="text-[10px] text-slate-500 block">/ 900 CIBIL</span>
                </div>
                <div className="border-l border-slate-800 pl-4 text-xs">
                  <p className="font-bold text-slate-200">{selectedCustomer.riskCategory} RISK</p>
                  <p className="text-[10px] text-slate-400">Underwriting Status: {selectedCustomer.status}</p>
                </div>
              </div>
            </div>

            {/* Financial Overview Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Verified Income
                </span>
                <p className="text-base font-extrabold text-emerald-400 mt-1">
                  ₹{selectedCustomer.monthlySalary.toLocaleString('en-IN')}/mo
                </p>
              </div>
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Active EMI Servicing
                </span>
                <p className="text-base font-extrabold text-slate-100 mt-1">
                  ₹{selectedCustomer.totalMonthlyEmi.toLocaleString('en-IN')}/mo
                </p>
              </div>
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Primary Bank
                </span>
                <p className="text-sm font-extrabold text-slate-200 mt-1 truncate">
                  {selectedCustomer.bankName}
                </p>
                <p className="text-[10px] font-mono text-slate-400">{selectedCustomer.ifscCode}</p>
              </div>
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Active Loan Count
                </span>
                <p className="text-base font-extrabold text-indigo-400 mt-1">
                  {selectedCustomer.activeLoansCount} Facilities
                </p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-800 mt-6 pt-2">
              {[
                { id: 'overview', label: 'Financial Overview' },
                { id: 'loans', label: `Active Loan Liabilities (${selectedCustomer.activeLoans.length})` },
                { id: 'identifiers', label: 'Extracted Identifiers & UPI' },
                { id: 'documents', label: `Documents (${selectedCustomer.documents.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'border-indigo-500 text-indigo-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="mt-6">
              {activeTab === 'overview' && (
                <div className="space-y-4 text-xs">
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4">
                    <h3 className="font-bold text-slate-200 mb-2 flex items-center gap-2">
                      <BarChart2 className="w-4 h-4 text-indigo-400" />
                      Debt Servicing Capacity (FOVR)
                    </h3>
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span>Monthly Income Utilized for Loan EMIs</span>
                      <span className="font-bold text-slate-200">
                        {((selectedCustomer.totalMonthlyEmi / selectedCustomer.monthlySalary) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        style={{
                          width: `${(selectedCustomer.totalMonthlyEmi / selectedCustomer.monthlySalary) * 100}%`,
                        }}
                        className="h-full bg-indigo-500 rounded-full"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">
                      Safe FOVR ceiling is 60.0%. Borrower has sufficient unencumbered monthly surplus buffer of ₹
                      {(selectedCustomer.monthlySalary - selectedCustomer.totalMonthlyEmi).toLocaleString('en-IN')}.
                    </p>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-indigo-950/20 border border-indigo-500/30 rounded-xl">
                    <div>
                      <h4 className="font-bold text-indigo-300">Run AI Comprehensive Forensic Assessment</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Deep analyze bank statements, salary stability, and circular transfers with Gemini.
                      </p>
                    </div>
                    <button
                      onClick={() => onNavigate('analysis')}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs shadow-md shadow-indigo-600/30"
                    >
                      View AI Audit Screen →
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'loans' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold">
                        <th className="py-2.5 px-3">Lender Name</th>
                        <th className="py-2.5 px-3">Facility Type</th>
                        <th className="py-2.5 px-3">Sanctioned</th>
                        <th className="py-2.5 px-3">Outstanding</th>
                        <th className="py-2.5 px-3">Monthly EMI</th>
                        <th className="py-2.5 px-3">30+ DPD</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {selectedCustomer.activeLoans.map((loan) => (
                        <tr key={loan.id} className="hover:bg-slate-800/40">
                          <td className="py-3 px-3 font-bold text-slate-200">{loan.lenderName}</td>
                          <td className="py-3 px-3 text-slate-300">{loan.loanType}</td>
                          <td className="py-3 px-3 font-mono">₹{loan.sanctionedAmount.toLocaleString('en-IN')}</td>
                          <td className="py-3 px-3 font-mono text-slate-300">
                            ₹{loan.outstandingBalance.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-3 font-extrabold text-emerald-400">
                            ₹{loan.monthlyEmi.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-3 font-bold">
                            {loan.dpd30PlusCount === 0 ? (
                              <span className="text-emerald-400">0 Days</span>
                            ) : (
                              <span className="text-rose-400">{loan.dpd30PlusCount} Spikes</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'identifiers' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                    <h4 className="font-bold text-slate-200 mb-3 flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-indigo-400" /> Extracted UPI Handles
                    </h4>
                    <ul className="space-y-2">
                      {selectedCustomer.upiIds.map((upi, idx) => (
                        <li key={idx} className="p-2 bg-slate-900 border border-slate-800 rounded-lg font-mono text-indigo-300">
                          {upi}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                    <h4 className="font-bold text-slate-200 mb-3 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-400" /> Linked Contact Numbers
                    </h4>
                    <ul className="space-y-2">
                      {selectedCustomer.phoneNumbers.map((ph, idx) => (
                        <li key={idx} className="p-2 bg-slate-900 border border-slate-800 rounded-lg font-mono text-slate-200">
                          {ph}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'documents' && (
                <div className="space-y-3">
                  {selectedCustomer.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-indigo-400" />
                        <div>
                          <p className="font-bold text-slate-200">{doc.name}</p>
                          <p className="text-[11px] text-slate-400">
                            {doc.type} • Uploaded {doc.uploadDate} • {doc.size}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {doc.verified ? (
                          <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-[10px] font-bold">
                            VERIFIED
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-lg text-[10px] font-bold">
                            PENDING VERIFICATION
                          </span>
                        )}
                        <button className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
