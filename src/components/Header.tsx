import React, { useState } from 'react';
import { 
  Trophy, 
  UserCheck, 
  Bot, 
  Bell, 
  FileSpreadsheet, 
  ShieldAlert, 
  RefreshCw, 
  ChevronDown,
  Layers,
  Sparkles,
  Users,
  Briefcase,
  FileText,
  KeyRound,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { UserRole, AdminUser } from '../types';
import { RIIBrandLogo } from './RIIBrandLogo';

interface HeaderProps {
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  onOpenAIChatbot: () => void;
  onOpenReports: () => void;
  onResetData: () => void;
  unreadNotifsCount: number;
  authenticatedAdmin?: AdminUser | null;
  onOpenAdminLogin?: () => void;
  onLogoutAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onSelectRole,
  onOpenAIChatbot,
  onOpenReports,
  onResetData,
  unreadNotifsCount,
  authenticatedAdmin,
  onOpenAdminLogin,
  onLogoutAdmin
}) => {
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const rolesList: { id: UserRole; label: string; icon: React.ReactNode; desc: string; badge: string }[] = [
    { id: 'public', label: '1. Public Portal & Home', icon: <Trophy className="w-4 h-4 text-amber-500" />, desc: 'Rules, Leaderboard, Prizes & Registration', badge: 'Public' },
    { id: 'team', label: '2. Team / Participant Portal', icon: <Users className="w-4 h-4 text-indigo-500" />, desc: 'Idea pitch, Gamification, Field Sales & Financials', badge: 'Participant' },
    { id: 'volunteer', label: '3. Volunteer Field Dashboard', icon: <UserCheck className="w-4 h-4 text-emerald-500" />, desc: 'Field log, Attendance, Volunteer XP & Gamification', badge: 'Field Staff' },
    { id: 'judge', label: '4. Judge 50-Pt Evaluation', icon: <Sparkles className="w-4 h-4 text-purple-500" />, desc: '50-Point marking scheme & Jury XP Badges', badge: 'Jury' },
    { id: 'auditor', label: '5. Finance Auditor Dashboard', icon: <FileText className="w-4 h-4 text-cyan-500" />, desc: 'Income/Expense verification & Gross Margin audit', badge: 'Financial Audit' },
    { id: 'coordinator', label: '6. Coordinator Control Center', icon: <Layers className="w-4 h-4 text-blue-500" />, desc: 'Judges, Food, Logistics & Program Co-ordinators', badge: 'Management' },
    { id: 'admin', label: '7. Super Admin ERP Panel', icon: <ShieldAlert className="w-4 h-4 text-rose-500" />, desc: 'Custom Templates, Gamification Controls, Audits', badge: 'Super Admin' }
  ];

  const activeRoleObj = rolesList.find(r => r.id === currentRole) || rolesList[0];

  return (
    <header className="sticky top-0 z-40 bg-indigo-950 border-b border-indigo-900 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand & Competition Title */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSelectRole('public')}>
          <RIIBrandLogo size="md" variant="light" showSubtitle={true} />
        </div>

        {/* Role Switcher & Header Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">

          {/* Admin Login / Auth Status Chip */}
          {authenticatedAdmin ? (
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs font-extrabold shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="truncate max-w-[120px]">{authenticatedAdmin.name.split(' ')[0]} (Admin)</span>
              {onLogoutAdmin && (
                <button
                  onClick={onLogoutAdmin}
                  className="p-1 hover:bg-emerald-800 rounded-full text-emerald-200 transition"
                  title="Logout Admin Session"
                >
                  <LogOut className="w-3 h-3" />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={() => onOpenAdminLogin ? onOpenAdminLogin() : onSelectRole('admin')}
              className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-pink-950/60 hover:bg-pink-900/80 border border-pink-700/60 text-pink-300 text-xs font-extrabold transition shadow-sm"
              title="Administrator Login Gateway"
            >
              <KeyRound className="w-3.5 h-3.5 text-pink-400" />
              <span>Admin Login</span>
            </button>
          )}

          {/* Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center space-x-1.5 sm:space-x-2 px-3 py-2 sm:px-3.5 sm:py-1.5 rounded-full bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-700/60 text-xs font-bold text-white transition shadow-sm min-h-[40px]"
            >
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                {activeRoleObj.icon}
                <div className="text-left hidden md:block">
                  <div className="text-[11px] font-bold text-white leading-none">{activeRoleObj.label}</div>
                </div>
                <span className="text-[10px] md:hidden font-bold text-indigo-200 bg-indigo-950/80 px-1.5 py-0.5 rounded-md border border-indigo-800">
                  {activeRoleObj.badge}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-indigo-300" />
            </button>

            {roleMenuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setRoleMenuOpen(false)}></div>
                <div className="absolute right-0 mt-2 w-[88vw] max-w-xs sm:w-80 bg-indigo-950 border border-indigo-800 rounded-2xl shadow-2xl z-20 overflow-hidden py-1">
                  <div className="px-3.5 py-2.5 bg-indigo-900/90 border-b border-indigo-800 flex justify-between items-center">
                    <span className="text-[11px] font-extrabold uppercase text-indigo-200 tracking-wider">Role Switcher (7 ERP Portals)</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 font-bold">Live Session</span>
                  </div>
                  <div className="divide-y divide-indigo-900 max-h-[380px] overflow-y-auto">
                    {rolesList.map(r => (
                      <button
                        key={r.id}
                        onClick={() => {
                          if (r.id === 'admin' && !authenticatedAdmin && onOpenAdminLogin) {
                            onOpenAdminLogin();
                          } else {
                            onSelectRole(r.id);
                          }
                          setRoleMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 text-left flex items-start space-x-3 transition min-h-[44px] ${
                          currentRole === r.id ? 'bg-indigo-800/80 text-white border-l-4 border-pink-500' : 'hover:bg-indigo-900/80 text-indigo-100'
                        }`}
                      >
                        <div className="mt-0.5 p-1.5 bg-indigo-900 rounded-lg flex-shrink-0">{r.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center gap-1">
                            <span className="text-xs font-bold text-white truncate">{r.label}</span>
                            <span className="text-[9px] px-2 py-0.5 rounded-full bg-indigo-900 text-indigo-300 border border-indigo-700/60 font-bold flex-shrink-0">
                              {r.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-indigo-300/80 mt-0.5 line-clamp-2">{r.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>


          {/* AI Assistant Button */}
          <button
            onClick={onOpenAIChatbot}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 text-white text-xs font-extrabold transition shadow-lg shadow-indigo-500/25"
          >
            <Bot className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">AI Helpdesk</span>
          </button>

          {/* Export Reports Button */}
          <button
            onClick={onOpenReports}
            className="p-2 rounded-full bg-indigo-900/80 hover:bg-indigo-800 text-emerald-400 border border-indigo-700/60 transition shadow-sm"
            title="Export Reports & Leaderboard (Excel/PDF)"
          >
            <FileSpreadsheet className="w-4 h-4" />
          </button>

          {/* Reset App Data */}
          <button
            onClick={() => {
              if (confirm("Reset application data to initial competition seed state?")) {
                onResetData();
              }
            }}
            className="p-2 rounded-full bg-indigo-900/80 hover:bg-indigo-800 text-indigo-300 border border-indigo-700/60 transition shadow-sm"
            title="Reset ERP Seed State"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

        </div>

      </div>
    </header>
  );
};
