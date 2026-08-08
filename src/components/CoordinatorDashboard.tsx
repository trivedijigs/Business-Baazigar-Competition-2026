import React, { useState } from 'react';
import { 
  Layers, 
  Users, 
  Award, 
  DollarSign, 
  Building2, 
  Truck, 
  Utensils, 
  Coins, 
  ShieldCheck, 
  Plus,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { CoordinatorCategory, CoordinatorUser, VolunteerUser, JudgeUser, Team } from '../types';

interface CoordinatorDashboardProps {
  coordinators: CoordinatorUser[];
  volunteers: VolunteerUser[];
  judges: JudgeUser[];
  teams: Team[];
  onAssignVolunteer: (volId: string, teamId: string) => void;
}

export const CoordinatorDashboard: React.FC<CoordinatorDashboardProps> = ({
  coordinators,
  volunteers,
  judges,
  teams,
  onAssignVolunteer
}) => {
  const [activeTab, setActiveTab] = useState<CoordinatorCategory>('program');

  const coordinatorTabs: { id: CoordinatorCategory; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'program', label: 'Program Director', icon: <Layers className="w-4 h-4" />, desc: 'Overall competition schedule & round progression' },
    { id: 'judges', label: 'Judges Coordinator', icon: <Award className="w-4 h-4" />, desc: 'Jury allocations & scoring completion' },
    { id: 'volunteer', label: 'Volunteer Coordinator', icon: <Users className="w-4 h-4" />, desc: 'Field volunteer mapping to team stalls' },
    { id: 'finance', label: 'Finance Coordinator', icon: <DollarSign className="w-4 h-4" />, desc: 'Stall cash registers & digital gateway' },
    { id: 'institution', label: 'Institution Coordinator', icon: <Building2 className="w-4 h-4" />, desc: 'College NOCs & university liaison' },
    { id: 'logistics', label: 'Logistics Coordinator', icon: <Truck className="w-4 h-4" />, desc: 'Stall setups, power & workspace allocation' },
    { id: 'food', label: 'Food Coordinator', icon: <Utensils className="w-4 h-4" />, desc: 'Catering tokens for teams, volunteers & judges' },
    { id: 'sponsorship', label: 'Sponsorship Coordinator', icon: <Coins className="w-4 h-4" />, desc: 'Sponsor banners, prize pool & branding' },
    { id: 'audit', label: 'Audit Coordinator', icon: <ShieldCheck className="w-4 h-4" />, desc: 'Verification compliance & fraud logs' }
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-2">
        <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
          <Layers className="w-3.5 h-3.5" />
          <span>Competition Executive Management Control Center</span>
        </div>
        <h1 className="text-2xl font-black">Coordinator Operations Dashboard</h1>
        <p className="text-xs text-slate-400">
          Managing 9 operational divisions across judges, volunteers, finance, logistics, food, and program execution.
        </p>
      </div>

      {/* Sub-Coordinator Category Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        {coordinatorTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl font-semibold text-xs whitespace-nowrap transition ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB CONTENT: VOLUNTEER MAPPING */}
      {activeTab === 'volunteer' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Volunteer Field Assignment Matrix</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <th className="py-2.5 px-3">Volunteer Name</th>
                  <th className="py-2.5 px-3">College</th>
                  <th className="py-2.5 px-3">Contact</th>
                  <th className="py-2.5 px-3">Currently Assigned Team</th>
                  <th className="py-2.5 px-3 text-right">Re-Assign Team</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {volunteers.map(vol => (
                  <tr key={vol.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{vol.name}</td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{vol.college}</td>
                    <td className="py-3 px-3 font-mono text-slate-500">{vol.phone}</td>
                    <td className="py-3 px-3 font-semibold text-indigo-600 dark:text-indigo-400">
                      {vol.assignedTeamName || 'Unassigned'}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <select
                        value={vol.assignedTeamId || ''}
                        onChange={e => onAssignVolunteer(vol.id, e.target.value)}
                        className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                      >
                        <option value="">Select Team...</option>
                        {teams.map(t => (
                          <option key={t.id} value={t.id}>{t.name} ({t.workspaceLocation})</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: JUDGES ALLOCATION */}
      {activeTab === 'judges' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Jury Panel Team Allocations</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {judges.map(judge => (
              <div key={judge.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">{judge.name}</div>
                    <div className="text-slate-500">{judge.designation} • {judge.organization}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 font-semibold">
                    {judge.assignedTeams.length} Teams
                  </span>
                </div>

                <div className="text-slate-600 dark:text-slate-300">
                  Assigned Teams: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{judge.assignedTeams.join(', ')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OTHER COORDINATOR MODULES SUMMARY */}
      {['program', 'finance', 'institution', 'logistics', 'food', 'sponsorship', 'audit'].includes(activeTab) && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white capitalize">{activeTab} Division Control Panel</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Active tracking for {activeTab} operations. System automatically synchronizes all stall telemetry, food tokens, and logistics statuses across the ERP.
          </p>

          <div className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs space-y-2">
            <div className="text-amber-400 font-bold">Operational Status: ALL SYSTEMS NOMINAL</div>
            <div>All {teams.length} competition stalls provisioned with high-speed power and QR scanner kits.</div>
          </div>
        </div>
      )}

    </div>
  );
};
