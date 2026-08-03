import React, { useState } from 'react';
import {
  Building,
  Search,
  Plus,
  Tag,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Edit2,
  Trash2,
  Sliders,
} from 'lucide-react';
import { LenderMaster } from '../types';

interface LenderMasterViewProps {
  lenders: LenderMaster[];
  onAddLender: (newLender: LenderMaster) => void;
  onToggleActive: (id: string) => void;
}

export const LenderMasterView: React.FC<LenderMasterViewProps> = ({
  lenders,
  onAddLender,
  onToggleActive,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states for adding lender
  const [lenderName, setLenderName] = useState('');
  const [lenderCode, setLenderCode] = useState('');
  const [category, setCategory] = useState<'NBFC' | 'Private Bank' | 'Fintech' | 'PSU Bank'>('NBFC');
  const [priorityBadge, setPriorityBadge] = useState<'Preferred' | 'Secondary' | 'Restricted' | 'Blacklisted'>('Preferred');
  const [keywordsStr, setKeywordsStr] = useState('');
  const [interestRateRange, setInterestRateRange] = useState('10.50% - 14.00%');
  const [minCibil, setMinCibil] = useState(700);

  const filteredLenders = lenders.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.lenderCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === 'ALL' || l.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleCreateLender = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lenderName || !lenderCode) return;

    const newObj: LenderMaster = {
      id: `lnd-${Date.now()}`,
      lenderCode: lenderCode.toUpperCase(),
      name: lenderName,
      category,
      priorityBadge,
      keywords: keywordsStr.split(',').map((k) => k.trim()).filter(Boolean),
      activeStatus: true,
      maxTenureMonths: 60,
      interestRateRange,
      minCibilScore: minCibil,
      logoBg: 'bg-indigo-600',
    };

    onAddLender(newObj);
    setShowAddModal(false);
    setLenderName('');
    setLenderCode('');
    setKeywordsStr('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <Building className="w-6 h-6 text-indigo-400" />
            Lender Master & Keyword Matching Registry
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure automated bank statement debit string keywords to identify EMI liabilities and loan obligations.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Lender Entity</span>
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
            placeholder="Search lender name, code, or keyword..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['ALL', 'Private Bank', 'NBFC', 'Fintech', 'PSU Bank'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'ALL' ? 'All Lenders' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Lender Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLenders.map((lender) => (
          <div
            key={lender.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                    {lender.lenderCode}
                  </span>
                  <h2 className="font-extrabold text-slate-100 text-base mt-1">{lender.name}</h2>
                  <span className="text-xs text-slate-400">{lender.category}</span>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                    lender.priorityBadge === 'Preferred'
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : lender.priorityBadge === 'Secondary'
                      ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
                      : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {lender.priorityBadge}
                </span>
              </div>

              {/* Keyword List */}
              <div className="mt-4 pt-3 border-t border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-indigo-400" /> Detection Strings ({lender.keywords.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {lender.keywords.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[10px] rounded-md"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div>
                <span>Rate: <strong className="text-slate-200">{lender.interestRateRange}</strong></span>
                <p className="text-[10px] text-slate-500">Min CIBIL: {lender.minCibilScore}</p>
              </div>

              <button
                onClick={() => onToggleActive(lender.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                  lender.activeStatus
                    ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                {lender.activeStatus ? 'ACTIVE ENGINE' : 'DISABLED'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Lender Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <h2 className="text-lg font-bold text-slate-100 mb-4">Add New Lender Entity</h2>

            <form onSubmit={handleCreateLender} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Lender Full Name</label>
                <input
                  type="text"
                  required
                  value={lenderName}
                  onChange={(e) => setLenderName(e.target.value)}
                  placeholder="e.g. Navi Finserv Ltd"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Lender Code</label>
                  <input
                    type="text"
                    required
                    value={lenderCode}
                    onChange={(e) => setLenderCode(e.target.value)}
                    placeholder="NAVI-FIN"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
                  >
                    <option value="NBFC">NBFC</option>
                    <option value="Private Bank">Private Bank</option>
                    <option value="Fintech">Fintech</option>
                    <option value="PSU Bank">PSU Bank</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">
                  Detection Keywords (Comma Separated)
                </label>
                <input
                  type="text"
                  required
                  value={keywordsStr}
                  onChange={(e) => setKeywordsStr(e.target.value)}
                  placeholder="NAVI, NAVI FIN, NAVIBANK, NAVIFIN"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl"
                >
                  Save Lender Entity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
