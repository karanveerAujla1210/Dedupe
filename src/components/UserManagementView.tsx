import React, { useState } from 'react';
import {
  ShieldAlert,
  Users,
  UserPlus,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  KeyRound,
  Lock,
} from 'lucide-react';
import { UserPersona } from '../types';

interface UserManagementViewProps {
  personas: UserPersona[];
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({ personas }) => {
  const [showInviteModal, setShowInviteModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-indigo-400" />
            User Access & Role Permission Matrix
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Role-Based Access Control (RBAC) for credit officers, underwriting managers, and compliance auditors.
          </p>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite New Team Member</span>
        </button>
      </div>

      {/* User Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-400" />
            Active Organization Members ({personas.length})
          </h2>
          <span className="text-xs text-slate-400">Enterprise Tenant: AUDITPRO-GLOBAL-IN</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase text-[10px] font-bold">
                <th className="py-3.5 px-4">User Officer</th>
                <th className="py-3.5 px-4">Role & Department</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Risk Override Permission</th>
                <th className="py-3.5 px-4">PDF Export Permission</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {personas.map((p) => (
                <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/30" />
                      <div>
                        <p className="font-bold text-slate-100">{p.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">ID: {p.id}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 rounded-lg text-[10px] font-bold">
                      {p.role}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">{p.department}</p>
                  </td>

                  <td className="py-3.5 px-4 font-mono text-slate-300">{p.email}</td>

                  <td className="py-3.5 px-4">
                    {p.role.includes('Manager') || p.role.includes('Officer') ? (
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Granted
                      </span>
                    ) : (
                      <span className="text-slate-500 font-bold flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5" /> Restricted
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Enabled
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-bold">
                      ACTIVE
                    </span>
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
