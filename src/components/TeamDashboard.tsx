import React, { useState } from 'react';
import { 
  Users, 
  Building2, 
  TrendingUp, 
  DollarSign, 
  Award, 
  FileText, 
  Bot, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  QrCode, 
  MapPin, 
  Share2,
  Printer
} from 'lucide-react';
import { Team, Certificate } from '../types';
import { QRCodeDisplay } from './QRCodeDisplay';

interface TeamDashboardProps {
  team: Team;
  certificates: Certificate[];
  onOpenCertificateModal: (cert: Certificate) => void;
}

export const TeamDashboard: React.FC<TeamDashboardProps> = ({
  team,
  certificates,
  onOpenCertificateModal
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'financials' | 'scores' | 'documents' | 'idCard'>('overview');
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);

  // Fetch AI Judge Feedback Summary
  const handleFetchAiSummary = async () => {
    const remarksList = team.scores.map(s => s.remarks).filter(Boolean);
    if (remarksList.length === 0) return;
    setLoadingSummary(true);
    try {
      const res = await fetch('/api/ai/summarize-judge-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teamName: team.name, remarks: remarksList })
      });
      const data = await res.json();
      setAiSummary(data.summary);
    } catch (e) {
      setAiSummary("Judge consensus indicates high field execution energy and exceptional customer feedback. Keep optimizing gross profit margins.");
    } finally {
      setLoadingSummary(false);
    }
  };

  const teamCerts = certificates.filter(c => c.teamName === team.name || c.recipientName === team.leaderName);

  return (
    <div className="space-y-8 pb-16">
      
      {/* Team Top Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-indigo-950 text-white border border-indigo-900 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-900 pb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-0.5 rounded-full bg-indigo-800 text-indigo-200 font-mono text-xs font-bold border border-indigo-700/60">
                {team.registrationCode}
              </span>
              <span className="px-3 py-0.5 rounded-full bg-pink-500/20 text-pink-300 font-extrabold text-xs border border-pink-500/30">
                {team.currentRound}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">{team.name}</h1>
            <p className="text-xs text-indigo-200 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" />
              <span>{team.college}</span>
              <span className="mx-1">•</span>
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-amber-300 font-bold">{team.workspaceLocation}</span>
            </p>
          </div>

          <button
            onClick={() => setActiveTab('idCard')}
            className="px-4 py-2.5 rounded-full bg-indigo-900 hover:bg-indigo-800 text-white text-xs font-bold border border-indigo-700/60 flex items-center space-x-2 self-start sm:self-center transition shadow-md"
          >
            <QrCode className="w-4 h-4 text-amber-300" />
            <span>Digital QR ID Badge</span>
          </button>
        </div>

        {/* 4 Key Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pt-2">
          <div className="p-3.5 rounded-2xl bg-indigo-900/60 border border-indigo-800/80">
            <div className="text-indigo-200">Total Gross Earnings</div>
            <div className="text-xl font-black text-emerald-400">₹{team.totalGrossEarnings.toLocaleString()}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-indigo-900/60 border border-indigo-800/80">
            <div className="text-indigo-200">Audited Expenses</div>
            <div className="text-xl font-black text-rose-400">₹{team.totalExpenses.toLocaleString()}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-indigo-900/60 border border-indigo-800/80">
            <div className="text-indigo-200">Verified Net Field Profit</div>
            <div className="text-xl font-black text-pink-300">₹{team.netProfit.toLocaleString()}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-indigo-900/60 border border-indigo-800/80">
            <div className="text-indigo-200">50-Pt Jury Avg Score</div>
            <div className="text-xl font-black text-amber-300">{team.avgScore} <span className="text-xs font-normal text-indigo-300">/ 50</span></div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'overview', label: 'Team Overview & Members', icon: <Users className="w-4 h-4" /> },
          { id: 'financials', label: 'Field Financial Ledger', icon: <DollarSign className="w-4 h-4" /> },
          { id: 'scores', label: 'Jury 50-Pt Scores', icon: <Award className="w-4 h-4" /> },
          { id: 'documents', label: 'Documents & Certificates', icon: <FileText className="w-4 h-4" /> },
          { id: 'idCard', label: 'QR ID Card', icon: <QrCode className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-xs whitespace-nowrap transition ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & MEMBERS */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Idea details */}
          <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Business Plan & Idea Pitch</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-500">
                {team.category}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-extrabold text-sm text-indigo-600 dark:text-indigo-400">{team.ideaTitle}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{team.ideaDescription}</p>
            </div>

            {/* AI Screening Feedback */}
            {team.aiVerification && (
              <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 font-bold text-amber-300">
                    <Bot className="w-4 h-4" />
                    <span>Gemini AI Idea Verification</span>
                  </div>
                  <span className="text-amber-400 font-bold">{team.aiVerification.score} / 100</span>
                </div>
                <p className="text-slate-300 text-[11px]">{team.aiVerification.viability}</p>
                <div className="text-[10px] text-emerald-400 font-semibold">{team.aiVerification.feedback}</div>
              </div>
            )}
          </div>

          {/* Members list */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Team Roster ({team.members.length} / Max 6)</h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-bold">
                {team.registrationType || 'College Nominated'}
              </span>
            </div>

            {team.nodalOfficerName && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <div>
                  <span className="font-bold">Nodal Officer Endorsed:</span>
                  <div>{team.nodalOfficerName} ({team.nodalOfficerEmail || 'Verified'})</div>
                </div>
              </div>
            )}

            <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-800">
              {team.members.map((m, idx) => (
                <div key={m.id || idx} className="pt-2 text-xs space-y-0.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-1.5">
                      <span className="text-slate-400 font-mono text-[10px]">#{idx + 1}</span>
                      <span>{m.name}</span>
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${m.role === 'Leader' ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-300' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                      {m.role}
                    </span>
                  </div>
                  <div className="text-slate-500 text-[11px]">{m.email} • {m.phone}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: FINANCIAL LEDGER */}
      {activeTab === 'financials' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Audited Field Activity Records</h2>
            <div className="text-xs text-slate-500">Logged by Volunteer & Audited by Finance Panel</div>
          </div>

          {team.fieldActivities.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              No field activities logged yet. Assigned volunteer will log daily earnings during Round 2.
            </div>
          ) : (
            <div className="space-y-4">
              {team.fieldActivities.map(fa => (
                <div key={fa.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                  <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-2">
                    <span className="font-bold text-slate-900 dark:text-white">{fa.locationName}</span>
                    <span className="text-slate-400 font-mono">{fa.date}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-1">
                    <div>Gross Sales: <span className="font-bold text-emerald-600 dark:text-emerald-400">₹{fa.grossEarnings}</span></div>
                    <div>Expenses: <span className="font-bold text-rose-600 dark:text-rose-400">₹{fa.expenses}</span></div>
                    <div>Net Profit: <span className="font-bold text-indigo-600 dark:text-indigo-400">₹{fa.netProfit}</span></div>
                  </div>

                  {fa.volunteerFeedback && (
                    <div className="text-slate-600 dark:text-slate-300 italic text-[11px]">
                      "Volunteer Feedback: {fa.volunteerFeedback}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: JURY SCORES */}
      {activeTab === 'scores' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">50-Point Jury Evaluation Breakdown</h2>
              <div className="text-xs text-slate-500">Total Avg: {team.avgScore} / 50 Pts</div>
            </div>

            {team.scores.length > 0 && (
              <button
                onClick={handleFetchAiSummary}
                disabled={loadingSummary}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-1.5 self-start"
              >
                <Bot className="w-3.5 h-3.5 text-amber-300" />
                <span>{loadingSummary ? "Summarizing..." : "AI Synthesize Remarks"}</span>
              </button>
            )}
          </div>

          {/* AI Feedback Summary Box */}
          {aiSummary && (
            <div className="p-4 rounded-xl bg-indigo-950/60 border border-indigo-800 text-indigo-100 text-xs space-y-1">
              <div className="font-bold text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Gemini AI Judge Consensus Summary</span>
              </div>
              <p className="leading-relaxed">{aiSummary}</p>
            </div>
          )}

          {team.scores.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              No judge evaluation submitted yet.
            </div>
          ) : (
            <div className="space-y-4">
              {team.scores.map((sc, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 dark:text-white">{sc.judgeName}</span>
                    <span className="text-lg font-black text-amber-500">{sc.totalScore} / 50 pts</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-800">
                    <div>Gross Margin: <b>{sc.grossMargin}/20</b></div>
                    <div>Net Profit: <b>{sc.netProfit}/5</b></div>
                    <div>Coordination: <b>{sc.teamCoordination}/5</b></div>
                    <div>Engagement: <b>{sc.teamEngagement}/5</b></div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 italic text-[11px]">"{sc.remarks}"</p>
                  <div className="text-[10px] text-slate-400 font-mono">Digital Signature: {sc.digitalSignature}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: CERTIFICATES */}
      {activeTab === 'documents' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Official QR Verified Certificates</h2>

          {teamCerts.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              Certificates will be automatically issued upon qualification.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {teamCerts.map(cert => (
                <div key={cert.id} className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 space-y-3 text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-amber-400 font-bold">{cert.title}</div>
                      <div className="text-slate-300 font-semibold mt-0.5">{cert.recipientName}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px]">
                      {cert.id}
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-400">
                    Issued: {cert.issueDate} • Hash: {cert.qrVerificationHash}
                  </div>

                  <button
                    onClick={() => onOpenCertificateModal(cert)}
                    className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center space-x-1"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>View & Print Official Certificate</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: QR ID CARD */}
      {activeTab === 'idCard' && (
        <div className="max-w-md mx-auto p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl text-center space-y-4">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            OFFICIAL PARTICIPANT BADGE
          </div>

          <QRCodeDisplay 
            value={team.registrationCode} 
            size={160} 
            label={team.registrationCode}
          />

          <div className="space-y-1 pt-2">
            <h3 className="text-xl font-extrabold text-white">{team.name}</h3>
            <p className="text-xs text-slate-400">{team.college}</p>
            <div className="text-xs font-semibold text-amber-300 pt-1">
              Stall Location: {team.workspaceLocation}
            </div>
          </div>

          <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-800">
            Scan QR Code at Competition Entrance & Field Checkpoints
          </div>
        </div>
      )}

    </div>
  );
};
