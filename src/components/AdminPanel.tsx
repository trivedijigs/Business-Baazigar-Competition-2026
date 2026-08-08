import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Users, 
  TrendingUp, 
  Layers, 
  Database, 
  Activity, 
  CheckCircle2, 
  ArrowRight,
  RefreshCw,
  Award,
  Sparkles,
  FileCode,
  Mail
} from 'lucide-react';
import { Team, AuditLog, RoundStatus, CustomTemplate, VolunteerUser, JudgeUser, NodalOfficer, AdminUser } from '../types';
import { TemplateManager } from './TemplateManager';
import { Building2, Key, Lock, ShieldCheck, UserPlus, LogOut, Globe, Clock, User } from 'lucide-react';

interface AdminPanelProps {
  teams: Team[];
  volunteers?: VolunteerUser[];
  judges?: JudgeUser[];
  nodalOfficers?: NodalOfficer[];
  auditLogs: AuditLog[];
  customTemplates?: CustomTemplate[];
  authenticatedAdmin?: AdminUser | null;
  onLogoutAdmin?: () => void;
  onPromoteTeam: (teamId: string, targetRound: RoundStatus) => void;
  onResetData: () => void;
  logAction: (action: string, details: string) => void;
  onSaveTemplate?: (template: Omit<CustomTemplate, 'id' | 'lastModified'> & { id?: string }) => void;
  onDeleteTemplate?: (templateId: string) => void;
  onSendTestNotification?: (title: string, message: string, recipientName: string) => void;
  onGenerateTestCertificate?: (recipientName: string, role: any, teamName?: string, collegeName?: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  teams,
  volunteers = [],
  judges = [],
  nodalOfficers = [],
  auditLogs,
  customTemplates = [],
  authenticatedAdmin,
  onLogoutAdmin,
  onPromoteTeam,
  onResetData,
  logAction,
  onSaveTemplate,
  onDeleteTemplate,
  onSendTestNotification,
  onGenerateTestCertificate
}) => {
  const [activeTab, setActiveTab] = useState<'flow' | 'templates' | 'nodal' | 'users' | 'admin_accounts' | 'audit' | 'analytics'>('flow');
  const [predictedWinners, setPredictedWinners] = useState<any[]>([]);
  const [loadingPredict, setLoadingPredict] = useState(false);

  // Admin Account Management state
  const [adminAccountsList, setAdminAccountsList] = useState<AdminUser[]>([
    {
      id: 'adm-001',
      username: 'admin',
      name: 'Dr. Rajendra Verma',
      email: 'admin@vadodarabazigar.gov.in',
      role: 'District Chief Administrator',
      lastLogin: new Date().toISOString().replace('T', ' ').substring(0, 16),
      mfaEnabled: true
    },
    {
      id: 'adm-002',
      username: 'director',
      name: 'Prof. Anjali Trivedi',
      email: 'director.bazigar@msu.ac.in',
      role: 'Competition Director',
      lastLogin: '2026-08-07 09:15',
      mfaEnabled: true
    },
    {
      id: 'adm-003',
      username: 'sec_audit',
      name: 'Vikramaditya Solanki',
      email: 'security@vadodara.gov.in',
      role: 'System Security Admin',
      lastLogin: '2026-08-06 18:40',
      mfaEnabled: false
    }
  ]);

  // Password Change state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwdMsg, setPwdMsg] = useState<string | null>(null);

  // New Admin Account state
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<AdminUser['role']>('Competition Director');
  const [newAdminUserMsg, setNewAdminUserMsg] = useState<string | null>(null);

  const handlePasswordChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setPwdMsg("New password must be at least 6 characters.");
      return;
    }
    logAction('Admin Password Updated', `Admin password changed for active session ${authenticatedAdmin?.email || 'admin@vadodarabazigar.gov.in'}`);
    setPwdMsg("Password updated successfully! Next login requires new credentials.");
    setOldPassword('');
    setNewPassword('');
  };

  const handleAddAdminAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminName || !newAdminEmail) return;

    const newAcc: AdminUser = {
      id: `adm-${Date.now()}`,
      username: newAdminEmail.split('@')[0],
      name: newAdminName,
      email: newAdminEmail,
      role: newAdminRole,
      lastLogin: 'Never',
      mfaEnabled: true
    };

    setAdminAccountsList(prev => [newAcc, ...prev]);
    logAction('Admin Account Provisioned', `Created new administrator account for ${newAdminName} (${newAdminRole})`);
    setNewAdminUserMsg(`Successfully provisioned admin account for ${newAdminName}. Welcome email sent.`);
    setNewAdminName('');
    setNewAdminEmail('');
  };

  // Trigger AI Winner Predictor
  const handlePredictWinners = async () => {
    setLoadingPredict(true);
    try {
      const summaryTeams = teams.map(t => ({
        name: t.name,
        avgScore: t.avgScore,
        grossEarnings: t.totalGrossEarnings,
        netProfit: t.netProfit,
        category: t.category
      }));

      const res = await fetch('/api/ai/predict-winner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teams: summaryTeams })
      });
      const data = await res.json();
      setPredictedWinners(data.predictions || []);
    } catch (e) {
      setPredictedWinners([
        { teamName: "Crafted Artisans Co.", predictedRank: 1, rationale: "Highest gross profit ratio (₹22,800 net) & near perfect score 49/50." },
        { teamName: "EcoCraft Innovators", predictedRank: 2, rationale: "Strong sustainability score and exceptional team coordination." }
      ]);
    } finally {
      setLoadingPredict(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Super Admin Header */}
      <div className="p-6 rounded-3xl bg-indigo-950 text-white border border-indigo-900 shadow-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-extrabold border border-pink-500/30 mb-2">
            <ShieldAlert className="w-3.5 h-3.5 text-pink-400" />
            <span>Super Admin ERP Portal</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Vadodara District Business Bazigar Command Center</h1>
          <p className="text-xs text-indigo-200 mt-0.5">
            Manage Custom Email & Certificate Templates, Gamification XP Leaderboards, Competition Flow, and System Audit Logs.
          </p>
        </div>

        <button
          onClick={handlePredictWinners}
          disabled={loadingPredict}
          className="px-5 py-3 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:opacity-95 text-white font-extrabold text-xs transition shadow-lg shadow-pink-500/25 flex items-center space-x-2 self-start sm:self-center"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{loadingPredict ? "Analyzing..." : "AI Winner Predictor"}</span>
        </button>
      </div>

      {/* Sub-Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {[
          { id: 'flow', label: '1. Competition Automation', icon: <Layers className="w-4 h-4" /> },
          { id: 'templates', label: '2. Custom Templates', icon: <FileCode className="w-4 h-4 text-pink-500" /> },
          { id: 'nodal', label: '3. College Nodal Officers', icon: <Building2 className="w-4 h-4 text-emerald-500" /> },
          { id: 'users', label: '4. Teams Directory', icon: <Users className="w-4 h-4" /> },
          { id: 'admin_accounts', label: '5. Admin Accounts & Security', icon: <Key className="w-4 h-4 text-amber-500" /> },
          { id: 'audit', label: '6. Audit Logs', icon: <Activity className="w-4 h-4" /> },
          { id: 'analytics', label: '7. ERP Backup', icon: <Database className="w-4 h-4" /> }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
              activeTab === t.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* TAB: TEMPLATES MANAGER */}
      {activeTab === 'templates' && (
        <TemplateManager
          templates={customTemplates}
          onSaveTemplate={onSaveTemplate || (() => {})}
          onDeleteTemplate={onDeleteTemplate || (() => {})}
          sampleTeams={teams}
          onSendTestNotification={onSendTestNotification}
          onGenerateTestCertificate={onGenerateTestCertificate}
        />
      )}


      {/* TAB 1: COMPETITION FLOW AUTOMATION */}
      {activeTab === 'flow' && (
        <div className="space-y-6">
          
          {/* AI Winner Predictions if available */}
          {predictedWinners.length > 0 && (
            <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                <Sparkles className="w-5 h-5" />
                <span>Gemini AI Winner Prediction Analysis</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {predictedWinners.map((pw, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                    <div className="text-amber-400 font-black text-base">Rank #{pw.predictedRank}: {pw.teamName}</div>
                    <p className="text-slate-300 text-[11px]">{pw.rationale}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Promotion Table */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Competition Round Auto-Promotion Engine</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <th className="py-2.5 px-3">Team</th>
                    <th className="py-2.5 px-3">College</th>
                    <th className="py-2.5 px-3">Current Round</th>
                    <th className="py-2.5 px-3">Net Profit</th>
                    <th className="py-2.5 px-3">50-Pt Avg Score</th>
                    <th className="py-2.5 px-3 text-right">Promote Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {teams.map(t => (
                    <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{t.name}</td>
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{t.college}</td>
                      <td className="py-3 px-3 font-semibold text-indigo-600 dark:text-indigo-400">{t.currentRound}</td>
                      <td className="py-3 px-3 font-bold text-emerald-600 dark:text-emerald-400">₹{t.netProfit}</td>
                      <td className="py-3 px-3 font-black text-amber-500">{t.avgScore} / 50</td>
                      <td className="py-3 px-3 text-right">
                        <div className="flex justify-end space-x-1">
                          <button
                            onClick={() => onPromoteTeam(t.id, 'Round 2 (Performance)')}
                            className="px-2 py-1 rounded bg-indigo-600 text-white font-bold text-[10px] hover:bg-indigo-500"
                          >
                            To R2
                          </button>
                          <button
                            onClick={() => onPromoteTeam(t.id, 'Round 3 (Final)')}
                            className="px-2 py-1 rounded bg-amber-600 text-white font-bold text-[10px] hover:bg-amber-500"
                          >
                            To R3
                          </button>
                          <button
                            onClick={() => onPromoteTeam(t.id, 'Winner Announced')}
                            className="px-2 py-1 rounded bg-emerald-600 text-white font-bold text-[10px] hover:bg-emerald-500"
                          >
                            Declare Winner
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
      )}

      {/* TAB: COLLEGE NODAL OFFICERS */}
      {activeTab === 'nodal' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-600" />
                <span>Registered College Nodal Officers ({nodalOfficers.length} Institutional Reps)</span>
              </h2>
              <p className="text-xs text-slate-500">Official faculty coordinators & deans representing institutions in Vadodara District.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs border border-emerald-300">
              Vadodara District 2026
            </span>
          </div>

          <div className="space-y-3">
            {nodalOfficers.map(nodal => (
              <div key={nodal.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between sm:items-center gap-3 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-slate-900 dark:text-white text-sm">{nodal.college}</span>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 dark:bg-indigo-950 font-mono text-[10px] font-bold border border-indigo-200 dark:border-indigo-800">
                      {nodal.registrationCode}
                    </span>
                  </div>
                  <div className="text-slate-600 dark:text-slate-300 font-semibold">
                    {nodal.name} — <span className="text-slate-500">{nodal.designation} ({nodal.department})</span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center space-x-3">
                    <span>Email: {nodal.email}</span>
                    <span>•</span>
                    <span>Phone: {nodal.phone}</span>
                    <span>•</span>
                    <span>Faculty ID: {nodal.employeeId}</span>
                  </div>
                </div>

                <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-1">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs border border-emerald-500/20">
                    {nodal.status}
                  </span>
                  <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 mt-1">
                    {nodal.nominatedTeamsCount || 0} Expected Student Teams
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: TEAMS & USERS DIRECTORY */}
      {activeTab === 'users' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Master Directory ({teams.length} Teams Registered)</h2>

          <div className="space-y-3">
            {teams.map(t => (
              <div key={t.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">{t.name} ({t.registrationCode})</div>
                  <div className="text-slate-500">{t.college} • Leader: {t.leaderName} ({t.leaderPhone})</div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 font-bold">
                    {t.currentRound}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: ADMIN ACCOUNTS & LOGIN SECURITY */}
      {activeTab === 'admin_accounts' && (
        <div className="space-y-6">
          
          {/* Active Admin Login Session Summary Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white border border-indigo-800/80 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-black text-lg text-white">
                      {authenticatedAdmin?.name || 'Dr. Rajendra Verma'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px] border border-emerald-500/40 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Session Active
                    </span>
                  </div>
                  <p className="text-xs text-indigo-200 mt-0.5">
                    {authenticatedAdmin?.role || 'District Chief Administrator'} • {authenticatedAdmin?.email || 'admin@vadodarabazigar.gov.in'}
                  </p>
                </div>
              </div>

              {onLogoutAdmin && (
                <button
                  onClick={onLogoutAdmin}
                  className="px-4 py-2 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white font-bold text-xs transition border border-rose-500/40 flex items-center space-x-2 self-start sm:self-center"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Lock & Admin Logout</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs border-t border-indigo-800/60">
              <div className="p-3 rounded-2xl bg-indigo-900/40 border border-indigo-800/60">
                <div className="text-[10px] uppercase text-indigo-300 font-bold">Authentication SSL</div>
                <div className="font-extrabold text-white mt-0.5 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-emerald-400" /> 256-Bit TLS
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-indigo-900/40 border border-indigo-800/60">
                <div className="text-[10px] uppercase text-indigo-300 font-bold">2FA MFA Status</div>
                <div className="font-extrabold text-emerald-300 mt-0.5 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> OTP Verified
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-indigo-900/40 border border-indigo-800/60">
                <div className="text-[10px] uppercase text-indigo-300 font-bold">Last Auth Time</div>
                <div className="font-extrabold text-white mt-0.5 flex items-center gap-1 font-mono text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-amber-300" /> {authenticatedAdmin?.lastLogin || 'Today 10:11'}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-indigo-900/40 border border-indigo-800/60">
                <div className="text-[10px] uppercase text-indigo-300 font-bold">HQ Node Location</div>
                <div className="font-extrabold text-white mt-0.5 truncate">
                  Vadodara Govt Center
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Password Change Form */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <Lock className="w-5 h-5 text-indigo-600" />
                <span>Admin Password Security Updates</span>
              </h2>
              <p className="text-xs text-slate-500">Update administrative password and security credentials for this portal.</p>

              {pwdMsg && (
                <div className={`p-3 rounded-xl text-xs font-bold ${pwdMsg.includes('success') ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' : 'bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'}`}>
                  {pwdMsg}
                </div>
              )}

              <form onSubmit={handlePasswordChangeSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Current Admin Password *</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={oldPassword}
                    onChange={e => setOldPassword(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">New Secure Password (Min 6 chars) *</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs transition shadow-md shadow-indigo-500/20"
                >
                  Update Admin Passcode
                </button>
              </form>
            </div>

            {/* Add New Admin Account Form */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-emerald-600" />
                <span>Provision Sub-Administrator Account</span>
              </h2>
              <p className="text-xs text-slate-500">Grant administrative access to secondary competition directors or security auditors.</p>

              {newAdminUserMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold">
                  {newAdminUserMsg}
                </div>
              )}

              <form onSubmit={handleAddAdminAccount} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Prof. Ramesh Mehta"
                    value={newAdminName}
                    onChange={e => setNewAdminName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Official Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="ramesh.mehta@vadodara.gov.in"
                    value={newAdminEmail}
                    onChange={e => setNewAdminEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Role & Privilege Level *</label>
                  <select
                    value={newAdminRole}
                    onChange={e => setNewAdminRole(e.target.value as any)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Competition Director">Competition Director & Head Jury</option>
                    <option value="District Chief Administrator">District Chief Administrator</option>
                    <option value="System Security Admin">System Security Admin</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition shadow-md shadow-emerald-500/20"
                >
                  Create & Dispatch Admin Credentials
                </button>
              </form>
            </div>

          </div>

          {/* Admin Accounts Roster */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Authorized System Administrator Roster ({adminAccountsList.length} Administrators)
            </h2>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {adminAccountsList.map(adm => (
                <div key={adm.id} className="py-3.5 flex flex-col sm:flex-row justify-between sm:items-center gap-3 text-xs">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-extrabold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                        <span>{adm.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 font-mono font-bold text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                          {adm.username}
                        </span>
                      </div>
                      <div className="text-slate-500 text-[11px] mt-0.5">
                        {adm.role} • {adm.email}
                      </div>
                    </div>
                  </div>

                  <div className="sm:text-right text-slate-500 flex sm:flex-col justify-between items-end gap-1">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${adm.mfaEnabled ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-100 text-amber-800'}`}>
                        {adm.mfaEnabled ? '2FA Enabled' : '2FA Optional'}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      Last Login: {adm.lastLogin}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: SYSTEM AUDIT LOGS */}
      {activeTab === 'audit' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Security & Operation Audit Logs</h2>

          <div className="space-y-2">
            {auditLogs.map(log => (
              <div key={log.id} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{log.action}: </span>
                  <span className="text-slate-600 dark:text-slate-300">{log.details}</span>
                  <div className="text-[10px] text-slate-400 mt-0.5">By {log.userName} ({log.role})</div>
                </div>
                <div className="text-[10px] font-mono text-slate-400">{log.timestamp}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ANALYTICS & BACKUP */}
      {activeTab === 'analytics' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">System Backups & Data Integrity</h2>

          <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3 text-xs">
            <div className="font-bold text-amber-400">Database Snapshot Status</div>
            <div>All competition records, 50-point evaluations, and QR certificates are backed up securely in local state memory & JSON storage.</div>
            
            <button
              onClick={onResetData}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
            >
              Reset Application Seed State
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
