import React, { useState } from 'react';
import { X, Users, Sparkles, Building, CreditCard, CheckCircle2 } from 'lucide-react';
import { Lead } from '../types';

interface NewLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLead: (lead: Lead) => void;
}

export const NewLeadModal: React.FC<NewLeadModalProps> = ({ isOpen, onClose, onAddLead }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [appliedAmount, setAppliedAmount] = useState('2000000');
  const [monthlySalary, setMonthlySalary] = useState('150000');
  const [employer, setEmployer] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [bankName, setBankName] = useState('HDFC Bank');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !employer || !panNumber) return;

    const salaryNum = Number(monthlySalary) || 100000;
    const appliedNum = Number(appliedAmount) || 1000000;

    // Estimate initial AI Risk score
    const estimatedScore = Math.min(880, Math.max(520, Math.floor(650 + (salaryNum / 10000))));

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      leadId: `LD-2025-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phone: phone || '+91 98000 11223',
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      appliedAmount: appliedNum,
      monthlySalary: salaryNum,
      employer,
      riskScore: estimatedScore,
      status: 'Qualified',
      assignedTo: 'Vikramaditya Sharma',
      dateCreated: new Date().toISOString().split('T')[0],
      panNumber: panNumber.toUpperCase(),
      bankName,
      accountNumber: `${Math.floor(100000000000 + Math.random() * 900000000000)}`,
      fovrPercentage: 35.0,
    };

    onAddLead(newLead);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-slate-100 text-sm">Create New Borrower Lead</h2>
              <p className="text-[11px] text-slate-400">Instant AI score calculation & credit check</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-400 font-bold mb-1">Borrower / Business Entity Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Acme Corp / Rajesh Verma"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 font-bold mb-1">PAN Number *</label>
              <input
                type="text"
                required
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value)}
                placeholder="ABCDE1234F"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 font-mono uppercase"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold mb-1">Mobile Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 font-bold mb-1">Applied Loan Amount (₹) *</label>
              <input
                type="number"
                required
                value={appliedAmount}
                onChange={(e) => setAppliedAmount(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 font-mono font-bold text-indigo-400"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-bold mb-1">Monthly Verified Salary (₹) *</label>
              <input
                type="number"
                required
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 font-mono font-bold text-emerald-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">Employer / Entity Name *</label>
            <input
              type="text"
              required
              value={employer}
              onChange={(e) => setEmployer(e.target.value)}
              placeholder="e.g. Acme Corp Technologies Pvt Ltd"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-md shadow-indigo-600/30 flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" /> Save & Calculate Risk Score
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
