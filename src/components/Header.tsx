import React, { useState } from 'react';
import {
  Search,
  Bell,
  ShieldCheck,
  User,
  PlusCircle,
  FileText,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  X,
  LogOut,
  Building2,
} from 'lucide-react';
import { UserPersona, ViewMode } from '../types';

interface HeaderProps {
  currentPersona: UserPersona;
  allPersonas: UserPersona[];
  onSelectPersona: (persona: UserPersona) => void;
  onNavigate: (view: ViewMode) => void;
  onOpenQuickUpload: () => void;
  onOpenNewLead: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPersona,
  allPersonas,
  onSelectPersona,
  onNavigate,
  onOpenQuickUpload,
  onOpenNewLead,
}) => {
  const [showPersonaMenu, setShowPersonaMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifications = [
    {
      id: 1,
      type: 'warning',
      title: 'Circular Transfer Suspicions Detected',
      desc: 'Statement STMT-2025-002 (Rohan Mehta) flagged 6 round-trip transfers.',
      time: '12m ago',
    },
    {
      id: 2,
      type: 'success',
      title: 'Lead Qualified Automatically',
      desc: 'Lead LD-2025-0891 (Acme Corp) achieved Risk Score 780/900.',
      time: '1h ago',
    },
    {
      id: 3,
      type: 'info',
      title: 'Monthly Underwriting Audit Ready',
      desc: 'Forensic PDF generated for Q1 Enterprise Borrower Portfolio.',
      time: '3h ago',
    },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800/80 sticky top-0 z-30 px-4 lg:px-6 py-3 flex items-center justify-between gap-4">
      {/* Search Input */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads, customer PAN, statement ID, accounts..."
            className="w-full bg-slate-950/70 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Header Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* System Health Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>RBI Engine Active</span>
        </div>

        {/* Quick Actions Menu */}
        <div className="relative">
          <button
            onClick={() => setShowQuickActions(!showQuickActions)}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold px-3 py-2 rounded-lg transition-colors shadow-sm shadow-indigo-600/30"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Quick Action</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-80" />
          </button>

          {showQuickActions && (
            <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 text-slate-200">
              <div className="px-3 py-1.5 border-b border-slate-800 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Create & Audit
              </div>
              <button
                onClick={() => {
                  setShowQuickActions(false);
                  onOpenQuickUpload();
                }}
                className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-slate-800 flex items-center gap-2 text-indigo-300 font-medium transition-colors"
              >
                <FileText className="w-4 h-4 text-indigo-400" />
                Upload Bank Statement
              </button>
              <button
                onClick={() => {
                  setShowQuickActions(false);
                  onOpenNewLead();
                }}
                className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-slate-800 flex items-center gap-2 text-slate-200 font-medium transition-colors"
              >
                <User className="w-4 h-4 text-emerald-400" />
                Add New Borrower Lead
              </button>
              <button
                onClick={() => {
                  setShowQuickActions(false);
                  onNavigate('reports');
                }}
                className="w-full text-left px-4 py-2.5 text-xs sm:text-sm hover:bg-slate-800 flex items-center gap-2 text-slate-200 font-medium transition-colors border-t border-slate-800/60"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                Generate Audit PDF
              </button>
            </div>
          )}
        </div>

        {/* Notifications Button & Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-3 z-50 text-slate-200">
              <div className="px-4 pb-2 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 font-semibold text-sm">
                  <Bell className="w-4 h-4 text-indigo-400" />
                  Audit Alerts & Flags
                </div>
                <span className="text-[11px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-medium">
                  3 New
                </span>
              </div>
              <div className="divide-y divide-slate-800/60 max-h-80 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3.5 hover:bg-slate-800/50 transition-colors flex gap-3 items-start">
                    {n.type === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    ) : n.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-slate-200">{n.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{n.desc}</p>
                      <span className="text-[10px] text-slate-500 mt-1 block">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-2 px-3 border-t border-slate-800 text-center">
                <button
                  onClick={() => {
                    setShowNotifications(false);
                    onNavigate('audit_logs');
                  }}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  View System Audit Logs →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Persona / User Profile Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowPersonaMenu(!showPersonaMenu)}
            className="flex items-center gap-2.5 p-1.5 pl-2.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950/60 transition-all text-left"
          >
            <img
              src={currentPersona.avatar}
              alt={currentPersona.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/40"
            />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-100 leading-tight">{currentPersona.name}</p>
              <p className="text-[10px] text-indigo-400 font-medium">{currentPersona.role}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showPersonaMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 text-slate-200">
              <div className="px-4 py-2 border-b border-slate-800">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Switch Active Persona
                </p>
                <p className="text-xs text-slate-300 mt-0.5 font-medium">{currentPersona.email}</p>
              </div>

              <div className="py-1">
                {allPersonas.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onSelectPersona(p);
                      setShowPersonaMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-xs flex items-center gap-3 hover:bg-slate-800/80 transition-colors ${
                      p.id === currentPersona.id ? 'bg-indigo-600/15 text-indigo-300 font-semibold border-l-2 border-indigo-500' : 'text-slate-300'
                    }`}
                  >
                    <img src={p.avatar} alt={p.name} className="w-7 h-7 rounded-full object-cover" />
                    <div>
                      <p className="font-medium text-slate-200">{p.name}</p>
                      <p className="text-[10px] text-slate-400">{p.role}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-2 mt-1 border-t border-slate-800 px-3">
                <button
                  onClick={() => {
                    setShowPersonaMenu(false);
                    onNavigate('workspace_settings');
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 rounded-lg flex items-center gap-2"
                >
                  <Building2 className="w-4 h-4 text-slate-400" />
                  Workspace Settings
                </button>
                <button
                  onClick={() => {
                    setShowPersonaMenu(false);
                    onNavigate('signin');
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10 rounded-lg flex items-center gap-2 mt-1"
                >
                  <LogOut className="w-4 h-4 text-rose-400" />
                  Sign Out / Switch Persona Screen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
