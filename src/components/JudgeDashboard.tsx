import React, { useState } from 'react';
import { 
  Sparkles, 
  Award, 
  CheckCircle2, 
  FileText, 
  Sliders, 
  UserCheck, 
  Building2, 
  PenTool,
  TrendingUp,
  Star
} from 'lucide-react';
import { Team, EvaluationScore, JudgeUser } from '../types';

interface JudgeDashboardProps {
  judges: JudgeUser[];
  teams: Team[];
  onSubmitEvaluation: (teamId: string, score: Omit<EvaluationScore, 'evaluatedAt' | 'totalScore'>) => void;
}

export const JudgeDashboard: React.FC<JudgeDashboardProps> = ({
  judges,
  teams,
  onSubmitEvaluation
}) => {
  const [selectedJudgeId, setSelectedJudgeId] = useState<string>(judges[0]?.id || 'judge-1');
  const [activeTeamId, setActiveTeamId] = useState<string>('team-101');

  // 50-Point Marking Sliders State
  const [teamCoordination, setTeamCoordination] = useState<number>(4.8);
  const [teamEngagement, setTeamEngagement] = useState<number>(4.7);
  const [customerRating, setCustomerRating] = useState<number>(4.9);
  const [grossMargin, setGrossMargin] = useState<number>(18.0);
  const [netProfit, setNetProfit] = useState<number>(4.8);
  const [businessJustification, setBusinessJustification] = useState<number>(4.5);
  const [selfEvaluation, setSelfEvaluation] = useState<number>(4.6);
  const [remarks, setRemarks] = useState<string>('Exceptional gross profit margin performance and excellent booth coordination.');
  const [digitalSignature, setDigitalSignature] = useState<string>('SIG-DR-RAO-9821');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const activeJudge = judges.find(j => j.id === selectedJudgeId) || judges[0];
  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];

  // Calculate live total
  const liveTotalScore = parseFloat(
    (
      teamCoordination +
      teamEngagement +
      customerRating +
      grossMargin +
      netProfit +
      businessJustification +
      selfEvaluation
    ).toFixed(1)
  );

  const handleSaveScore = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitEvaluation(activeTeam.id, {
      judgeId: activeJudge.id,
      judgeName: activeJudge.name,
      teamCoordination: Number(teamCoordination),
      teamEngagement: Number(teamEngagement),
      customerRating: Number(customerRating),
      grossMargin: Number(grossMargin),
      netProfit: Number(netProfit),
      businessJustification: Number(businessJustification),
      selfEvaluation: Number(selfEvaluation),
      remarks,
      digitalSignature
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Judge Portal Header */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Grand Jury Portal</span>
          </div>
          <h1 className="text-2xl font-black">{activeJudge?.name || 'Judge Portal'}</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {activeJudge?.designation} • {activeJudge?.organization}
          </p>
        </div>

        {/* Live Score Counter */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-900/60 to-indigo-900/60 border border-purple-500/30 text-center">
          <div className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">Calculated Score</div>
          <div className="text-3xl font-black text-white">{liveTotalScore} <span className="text-sm font-normal text-slate-300">/ 50 Pts</span></div>
        </div>
      </div>

      {/* Main Grid: Queue + 50-Pt Form */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Team Queue Sidebar */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-purple-500" />
            <span>Allocated Teams Queue</span>
          </h2>

          <div className="space-y-2">
            {teams.map(t => {
              const alreadyScored = t.scores.some(s => s.judgeId === activeJudge.id);
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTeamId(t.id)}
                  className={`w-full p-3 rounded-xl text-left border transition text-xs ${
                    activeTeamId === t.id
                      ? 'bg-purple-950/60 text-white border-purple-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold">{t.name}</span>
                    {alreadyScored ? (
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-semibold">
                        Scored
                      </span>
                    ) : (
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-400 font-semibold">
                        Pending
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">{t.college}</div>
                  <div className="text-[10px] text-amber-300 font-mono mt-1">
                    Gross Margin ₹{t.totalGrossEarnings - t.totalExpenses} (Net: ₹{t.netProfit})
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 50-Point Evaluation Form */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">50-Point Evaluation Sheet</h2>
              <p className="text-xs text-slate-500">Evaluating: <span className="font-bold text-indigo-600 dark:text-indigo-400">{activeTeam.name}</span> ({activeTeam.college})</p>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Team Category</div>
              <div className="font-bold text-amber-500 text-xs">{activeTeam.category}</div>
            </div>
          </div>

          {savedSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>50-Point Evaluation & Digital Signature saved successfully!</span>
            </div>
          )}

          <form onSubmit={handleSaveScore} className="space-y-6 text-xs">
            
            {/* 7 Standard Marking Criteria */}
            <div className="space-y-4">
              
              {/* 1. Gross Profit Margin (Max 20) */}
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>1. Gross Profit Margin (Financial Audit Ratio)</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">{grossMargin} / 20 Pts</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  step="0.5"
                  value={grossMargin}
                  onChange={e => setGrossMargin(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <p className="text-[10px] text-emerald-700 dark:text-emerald-400">
                  Actual Gross Earnings logged: ₹{activeTeam.totalGrossEarnings.toLocaleString()}
                </p>
              </div>

              {/* 2. Net Field Profit (Max 5) */}
              <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-2">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>2. Net Field Profit Achievement</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{netProfit} / 5 Pts</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.1"
                  value={netProfit}
                  onChange={e => setNetProfit(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
                <p className="text-[10px] text-indigo-700 dark:text-indigo-400">
                  Actual Net Field Profit banked: ₹{activeTeam.netProfit.toLocaleString()}
                </p>
              </div>

              {/* 3. Team Coordination (Max 5) */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>3. Team Coordination & Booth Execution</span>
                  <span className="text-amber-500 font-extrabold">{teamCoordination} / 5 Pts</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.1"
                  value={teamCoordination}
                  onChange={e => setTeamCoordination(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* 4. Team Engagement (Max 5) */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>4. Team Engagement & Visitor Outreach</span>
                  <span className="text-amber-500 font-extrabold">{teamEngagement} / 5 Pts</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.1"
                  value={teamEngagement}
                  onChange={e => setTeamEngagement(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* 5. Customer Rating (Max 5) */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>5. Customer Satisfaction Rating</span>
                  <span className="text-amber-500 font-extrabold">{customerRating} / 5 Pts</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.1"
                  value={customerRating}
                  onChange={e => setCustomerRating(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* 6. Business Justification (Max 5) */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>6. Business Model Justification & Feasibility</span>
                  <span className="text-amber-500 font-extrabold">{businessJustification} / 5 Pts</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.1"
                  value={businessJustification}
                  onChange={e => setBusinessJustification(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* 7. Self Evaluation (Max 5) */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>7. Self Evaluation & Unit Economics Pitch</span>
                  <span className="text-amber-500 font-extrabold">{selfEvaluation} / 5 Pts</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.1"
                  value={selfEvaluation}
                  onChange={e => setSelfEvaluation(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

            </div>

            {/* Remarks & Digital Signature */}
            <div className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Jury Remarks & Feedback *</label>
                <textarea
                  rows={3}
                  value={remarks}
                  onChange={e => setRemarks(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Judge Digital Signature Key *</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={digitalSignature}
                    onChange={e => setDigitalSignature(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-white"
                  />
                  <div className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                    <PenTool className="w-4 h-4 text-purple-500" />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs transition shadow-lg shadow-purple-600/20 flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
              <span>Submit Signed 50-Point Score ({liveTotalScore} Pts)</span>
            </button>

          </form>
        </div>

      </div>

    </div>
  );
};
