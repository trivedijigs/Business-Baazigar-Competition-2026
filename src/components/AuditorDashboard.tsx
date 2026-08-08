import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  ShieldCheck, 
  TrendingUp, 
  Search,
  Filter
} from 'lucide-react';
import { Team, AuditVerification } from '../types';

interface AuditorDashboardProps {
  teams: Team[];
  logAction: (action: string, details: string) => void;
}

export const AuditorDashboard: React.FC<AuditorDashboardProps> = ({
  teams,
  logAction
}) => {
  const [selectedTeamId, setSelectedTeamId] = useState<string>('team-101');
  const [auditStatuses, setAuditStatuses] = useState<Record<string, 'verified' | 'pending' | 'flagged'>>({
    'team-101': 'verified',
    'team-102': 'verified',
    'team-103': 'pending',
    'team-104': 'verified'
  });

  const [auditorRemarks, setAuditorRemarks] = useState<Record<string, string>>({
    'team-101': 'Receipts and digital payments 100% matched with cash register.',
    'team-102': 'Verified sales ledger.',
    'team-103': 'Pending receipt uploads for raw material expenses.',
    'team-104': 'Verified. All gross sales deposited to competition escrow.'
  });

  const activeTeam = teams.find(t => t.id === selectedTeamId) || teams[0];

  const handleUpdateAuditStatus = (teamId: string, status: 'verified' | 'pending' | 'flagged', remarks: string) => {
    setAuditStatuses(prev => ({ ...prev, [teamId]: status }));
    setAuditorRemarks(prev => ({ ...prev, [teamId]: remarks }));
    logAction('Auditor Verification', `Set audit status for team ${teamId} to ${status.toUpperCase()}`);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Auditor Header */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/30 mb-2">
            <FileText className="w-3.5 h-3.5" />
            <span>Financial Integrity & Auditor Portal</span>
          </div>
          <h1 className="text-2xl font-black">Competition Finance Audit Ledger</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Verifying Gross Income, Field Expenses, Net Profit calculations, and cash receipts.
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-slate-800 border border-slate-700 text-xs flex space-x-4">
          <div>
            <div className="text-slate-400">Total Audited Volume</div>
            <div className="text-xl font-black text-emerald-400">
              ₹{teams.reduce((acc, t) => acc + t.totalGrossEarnings, 0).toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-slate-400">Verified Net Profit</div>
            <div className="text-xl font-black text-indigo-400">
              ₹{teams.reduce((acc, t) => acc + t.netProfit, 0).toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout: Teams Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Teams List */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Teams Financial Audit Queue</h2>

          <div className="space-y-2">
            {teams.map(t => {
              const status = auditStatuses[t.id] || 'pending';
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTeamId(t.id)}
                  className={`w-full p-3 rounded-xl text-left border transition text-xs ${
                    selectedTeamId === t.id
                      ? 'bg-cyan-950/60 text-white border-cyan-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold">{t.name}</span>
                    <span className={`text-[10px] px-2 py-0.2 rounded font-bold uppercase ${
                      status === 'verified' ? 'bg-emerald-500/20 text-emerald-400' :
                      status === 'flagged' ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {status}
                    </span>
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">{t.college}</div>
                  <div className="text-[10px] text-cyan-300 font-mono mt-1">
                    Gross: ₹{t.totalGrossEarnings} | Exp: ₹{t.totalExpenses} | Net: ₹{t.netProfit}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Audit Verification Control Form */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Audit Verification & Discrepancy Log</h2>
              <p className="text-xs text-slate-500">Auditing: <span className="font-bold text-indigo-600 dark:text-indigo-400">{activeTeam.name}</span></p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 text-xs font-bold">
              Code: {activeTeam.registrationCode}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-slate-500">Reported Gross Sales</div>
              <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">₹{activeTeam.totalGrossEarnings.toLocaleString()}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-slate-500">Reported Expenses</div>
              <div className="text-xl font-extrabold text-rose-600 dark:text-rose-400">₹{activeTeam.totalExpenses.toLocaleString()}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-slate-500">Net Audited Profit</div>
              <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">₹{activeTeam.netProfit.toLocaleString()}</div>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Auditor Verification Status</label>
              <div className="flex space-x-3">
                {[
                  { id: 'verified', label: 'Verified ✓', color: 'bg-emerald-600 text-white' },
                  { id: 'pending', label: 'Pending Info', color: 'bg-amber-500 text-slate-950' },
                  { id: 'flagged', label: 'Flag Discrepancy ⚠', color: 'bg-rose-600 text-white' }
                ].map(s => (
                  <button
                    key={s.id}
                    onClick={() => handleUpdateAuditStatus(activeTeam.id, s.id as any, auditorRemarks[activeTeam.id] || '')}
                    className={`px-4 py-2 rounded-xl font-bold transition ${
                      (auditStatuses[activeTeam.id] || 'pending') === s.id
                        ? s.color
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Auditor Remarks & Cash Audit Findings</label>
              <textarea
                rows={3}
                value={auditorRemarks[activeTeam.id] || ''}
                onChange={e => setAuditorRemarks({ ...auditorRemarks, [activeTeam.id]: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
              ></textarea>
            </div>

            <button
              onClick={() => handleUpdateAuditStatus(activeTeam.id, auditStatuses[activeTeam.id] || 'verified', auditorRemarks[activeTeam.id] || 'Verified')}
              className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition flex items-center justify-center space-x-2 shadow-md shadow-cyan-600/20"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Sign Financial Audit Certificate</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
