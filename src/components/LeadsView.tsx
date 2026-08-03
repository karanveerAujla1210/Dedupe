import React, { useState } from 'react';
import {
  Users,
  Search,
  Filter,
  PlusCircle,
  Sparkles,
  ArrowUpDown,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Building2,
  Phone,
  Mail,
  FileCheck2,
} from 'lucide-react';
import { Lead, LeadStatus, ViewMode } from '../types';

interface LeadsViewProps {
  leads: Lead[];
  onNavigate: (view: ViewMode) => void;
  onOpenNewLead: () => void;
  onSelectLead: (lead: Lead) => void;
  onUpdateLeadStatus: (leadId: string, status: LeadStatus) => void;
  onRunAiUnderwrite: (lead: Lead) => void;
}

export const LeadsView: React.FC<LeadsViewProps> = ({
  leads,
  onNavigate,
  onOpenNewLead,
  onSelectLead,
  onUpdateLeadStatus,
  onRunAiUnderwrite,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.employer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.leadId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.panNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = selectedStatus === 'ALL' || lead.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-400" />
            Borrower Lead Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time lead qualification, automated credit score evaluation, and debt servicing ratio (FOVR) limits.
          </p>
        </div>

        <button
          onClick={onOpenNewLead}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Borrower Lead</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter by name, employer, PAN, Lead ID..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {['ALL', 'New', 'In Progress', 'Qualified', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedStatus === status
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {status === 'ALL' ? 'All Leads' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <th className="py-3.5 px-4">Lead ID & Name</th>
                <th className="py-3.5 px-4">Applied Amount & Salary</th>
                <th className="py-3.5 px-4">Employer & Bank</th>
                <th className="py-3.5 px-4">AI Risk Score</th>
                <th className="py-3.5 px-4">FOVR Ratio</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-100">{lead.name}</p>
                        <p className="text-[11px] font-mono text-indigo-400">{lead.leadId}</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">PAN: {lead.panNumber}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <p className="font-extrabold text-slate-100">
                      ₹{lead.appliedAmount.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[11px] font-bold text-emerald-400 mt-0.5">
                      Salary: ₹{lead.monthlySalary.toLocaleString('en-IN')}/mo
                    </p>
                  </td>

                  <td className="py-4 px-4">
                    <p className="font-semibold text-slate-200 truncate max-w-[180px]">{lead.employer}</p>
                    <p className="text-[11px] text-slate-400">{lead.bankName}</p>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-extrabold font-mono ${
                          lead.riskScore >= 750
                            ? 'text-emerald-400'
                            : lead.riskScore >= 600
                            ? 'text-amber-400'
                            : 'text-rose-400'
                        }`}
                      >
                        {lead.riskScore}
                      </span>
                      <span className="text-[10px] text-slate-500">/900</span>
                    </div>
                    {/* Score Bar */}
                    <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                      <div
                        style={{ width: `${(lead.riskScore / 900) * 100}%` }}
                        className={`h-full rounded-full ${
                          lead.riskScore >= 750
                            ? 'bg-emerald-500'
                            : lead.riskScore >= 600
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                        }`}
                      />
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <p className="font-bold text-slate-200">{lead.fovrPercentage}%</p>
                    <p className="text-[10px] text-slate-400">
                      {lead.fovrPercentage <= 45 ? 'Safe Capacity' : 'High Debt Burden'}
                    </p>
                  </td>

                  <td className="py-4 px-4">
                    <select
                      value={lead.status}
                      onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold focus:outline-none border cursor-pointer ${
                        lead.status === 'Qualified'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : lead.status === 'In Progress'
                          ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
                          : lead.status === 'Rejected'
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>

                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onRunAiUnderwrite(lead)}
                        title="Run AI Underwriting & Risk Analysis"
                        className="p-1.5 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-lg border border-indigo-500/30 transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          onSelectLead(lead);
                          onNavigate('customers');
                        }}
                        title="View Customer Deep Profile"
                        className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-semibold border border-slate-700 transition-colors flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> Profile
                      </button>
                    </div>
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
