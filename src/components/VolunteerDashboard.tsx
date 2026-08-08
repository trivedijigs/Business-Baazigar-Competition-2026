import React, { useState } from 'react';
import { 
  UserCheck, 
  MapPin, 
  DollarSign, 
  Camera, 
  Star, 
  CheckCircle2, 
  Plus, 
  Users, 
  Clock,
  TrendingUp,
  FileText,
  Award
} from 'lucide-react';
import { Team, FieldActivityRecord, VolunteerUser } from '../types';

interface VolunteerDashboardProps {
  volunteers: VolunteerUser[];
  teams: Team[];
  onAddFieldActivity: (activity: Omit<FieldActivityRecord, 'id'>) => void;
}

export const VolunteerDashboard: React.FC<VolunteerDashboardProps> = ({
  volunteers,
  teams,
  onAddFieldActivity
}) => {
  const [selectedVolId, setSelectedVolId] = useState<string>(volunteers[0]?.id || 'vol-1');
  const [activeTeamId, setActiveTeamId] = useState<string>('team-101');

  // Attendance Toggle
  const [attendanceMarked, setAttendanceMarked] = useState<boolean>(true);

  // Field Report Form State
  const [grossEarnings, setGrossEarnings] = useState<number>(12500);
  const [expenses, setExpenses] = useState<number>(3800);
  const [locationName, setLocationName] = useState('Stall A-12, Main Pavilion');
  const [customerCount, setCustomerCount] = useState<number>(35);
  const [customerRating, setCustomerRating] = useState<number>(4.8);
  const [volunteerFeedback, setVolunteerFeedback] = useState('Punctual team. High footfall and sold out majority stock by 4 PM.');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const activeVol = volunteers.find(v => v.id === selectedVolId) || volunteers[0];
  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    onAddFieldActivity({
      teamId: activeTeam.id,
      volunteerId: activeVol.id,
      volunteerName: activeVol.name,
      date: new Date().toISOString().split('T')[0],
      grossEarnings: Number(grossEarnings),
      expenses: Number(expenses),
      netProfit: Number(grossEarnings) - Number(expenses),
      locationName: locationName || activeTeam.workspaceLocation,
      customerFeedbackCount: Number(customerCount),
      avgCustomerRating: Number(customerRating),
      volunteerFeedback,
      photos: []
    });

    setSubmittedMessage(true);
    setTimeout(() => setSubmittedMessage(false), 4000);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Volunteer Header */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 mb-2">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Field Activity Staff Portal</span>
          </div>
          <h1 className="text-2xl font-black">{activeVol?.name || 'Volunteer Dashboard'}</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            College: {activeVol?.college} • Assigned Team: <span className="text-amber-400 font-bold">{activeTeam?.name}</span>
          </p>
        </div>

        {/* Daily Attendance Card */}
        <div className="p-3 rounded-2xl bg-slate-800 border border-slate-700 flex items-center space-x-3 text-xs">
          <div>
            <div className="text-slate-400 text-[11px]">Daily Attendance</div>
            <div className={`font-bold ${attendanceMarked ? 'text-emerald-400' : 'text-amber-400'}`}>
              {attendanceMarked ? 'Present Today' : 'Not Marked'}
            </div>
          </div>
          <button
            onClick={() => setAttendanceMarked(!attendanceMarked)}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs transition ${
              attendanceMarked ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-slate-950'
            }`}
          >
            {attendanceMarked ? 'Marked ✓' : 'Mark Attendance'}
          </button>
        </div>
      </div>

      {/* Main Grid: Form + Team Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Team Selection List */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-500" />
            <span>Select Active Stall Team</span>
          </h2>

          <div className="space-y-2">
            {teams.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTeamId(t.id)}
                className={`w-full p-3 rounded-xl text-left border transition text-xs ${
                  activeTeamId === t.id
                    ? 'bg-indigo-950/60 text-white border-indigo-500 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                <div className="font-bold">{t.name}</div>
                <div className="text-[11px] opacity-80">{t.college} • {t.workspaceLocation}</div>
                <div className="text-[10px] text-amber-400 font-semibold mt-1">
                  Gross: ₹{t.totalGrossEarnings} | Net: ₹{t.netProfit}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Daily Field Report Submission Form */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Daily Field Activity & Financial Report Entry</h2>
              <p className="text-xs text-slate-500">Target Team: {activeTeam.name} ({activeTeam.workspaceLocation})</p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
              Round 2 Live
            </span>
          </div>

          {submittedMessage && (
            <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Field Activity & Financial Ledger updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleSubmitReport} className="space-y-4 text-xs">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Gross Sales / Earnings (₹) *</label>
                <input
                  type="number"
                  value={grossEarnings}
                  onChange={e => setGrossEarnings(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Total Field Expenses (₹) *</label>
                <input
                  type="number"
                  value={expenses}
                  onChange={e => setExpenses(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Calculated Net Field Profit (₹)</label>
                <div className="w-full px-3 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-black text-indigo-600 dark:text-indigo-400">
                  ₹ {(Number(grossEarnings) - Number(expenses)).toLocaleString()}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Stall / Location Name</label>
                <input
                  type="text"
                  value={locationName}
                  onChange={e => setLocationName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Customers / Visitors Served</label>
                <input
                  type="number"
                  value={customerCount}
                  onChange={e => setCustomerCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Average Customer Rating (1 to 5)</label>
                <input
                  type="number"
                  step="0.1"
                  max="5"
                  value={customerRating}
                  onChange={e => setCustomerRating(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Volunteer Field Remarks & Observations *</label>
              <textarea
                rows={3}
                value={volunteerFeedback}
                onChange={e => setVolunteerFeedback(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
              ></textarea>
            </div>

            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Camera className="w-4 h-4 text-indigo-500" />
                <span className="font-semibold text-slate-700 dark:text-slate-300">Stall Activity Photo Verification</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500">
                Photo Uploaded ✓
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-black text-xs transition shadow-md shadow-emerald-500/20 flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Submit Verified Field Report to Auditor Panel</span>
            </button>

          </form>
        </div>

      </div>

    </div>
  );
};
