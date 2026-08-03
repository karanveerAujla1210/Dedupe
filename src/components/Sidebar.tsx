import React from 'react';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  FileCheck2,
  FileText,
  BarChart3,
  PieChart,
  Building,
  ShieldAlert,
  SlidersHorizontal,
  History,
  Shield,
  UploadCloud,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { ViewMode, UserPersona } from '../types';

interface SidebarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  currentPersona: UserPersona;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  currentPersona,
  collapsed,
  onToggleCollapse,
}) => {
  const menuSections = [
    {
      title: 'OVERVIEW',
      items: [
        { id: 'dashboard', label: 'Loan Intelligence', icon: LayoutDashboard, badge: 'Live' },
        { id: 'leads', label: 'Lead Management', icon: Users, badge: '6' },
        { id: 'customers', label: 'Customer Directory', icon: UserCheck, badge: '3' },
      ],
    },
    {
      title: 'STATEMENT AUDIT',
      items: [
        { id: 'statements', label: 'Statement Upload', icon: UploadCloud },
        { id: 'statement_detail', label: 'Transaction Audit', icon: FileCheck2 },
        { id: 'analysis', label: 'Financial Risk Assessment', icon: BarChart3, badge: 'AI' },
      ],
    },
    {
      title: 'INTELLIGENCE & REPORTS',
      items: [
        { id: 'reports', label: 'Reporting Center', icon: PieChart },
        { id: 'lender_master', label: 'Lender Master Registry', icon: Building },
      ],
    },
    {
      title: 'ADMINISTRATION',
      items: [
        { id: 'user_management', label: 'User & Access Matrix', icon: ShieldAlert },
        { id: 'audit_logs', label: 'System Audit Logs', icon: History },
        { id: 'workspace_settings', label: 'Workspace Configuration', icon: SlidersHorizontal },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {!collapsed && (
        <div
          onClick={onToggleCollapse}
          className="lg:hidden fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen bg-slate-950 border-r border-slate-800/80 flex flex-col justify-between z-50 transition-all duration-300 ${
          collapsed ? '-translate-x-full lg:translate-x-0 lg:w-20' : 'w-72 translate-x-0'
        }`}
      >
        {/* Top Header Logo */}
        <div className="p-4 border-b border-slate-800/80 flex items-center justify-between h-16">
          <div
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-white" />
            </div>
            {!collapsed && (
              <div>
                <h1 className="font-bold text-slate-100 text-base tracking-tight leading-none">
                  Audit<span className="text-indigo-400">Pro</span>
                </h1>
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  Enterprise Underwriting
                </span>
              </div>
            )}
          </div>

          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-colors"
            title="Toggle Sidebar"
          >
            {collapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5 lg:hidden" />}
          </button>
        </div>

        {/* Navigation Scroll Area */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-800">
          {menuSections.map((section) => (
            <div key={section.title}>
              {!collapsed && (
                <h2 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                  {section.title}
                </h2>
              )}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id as ViewMode)}
                      title={collapsed ? item.label : undefined}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-xs transition-all ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                        {!collapsed && <span>{item.label}</span>}
                      </div>

                      {!collapsed && item.badge && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : item.badge === 'AI' || item.badge === 'Live'
                              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Workspace & Active Persona Footer */}
        {!collapsed ? (
          <div className="p-3 border-t border-slate-800/80 bg-slate-950/80">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
              <img
                src={currentPersona.avatar}
                alt={currentPersona.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/30 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate">{currentPersona.name}</p>
                <p className="text-[10px] text-indigo-400 font-medium truncate">{currentPersona.role}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        ) : (
          <div className="p-3 border-t border-slate-800/80 flex justify-center">
            <img
              src={currentPersona.avatar}
              alt={currentPersona.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/40"
              title={currentPersona.name}
            />
          </div>
        )}
      </aside>
    </>
  );
};
