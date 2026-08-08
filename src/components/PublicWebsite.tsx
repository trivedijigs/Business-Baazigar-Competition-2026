import React, { useState } from 'react';
import { 
  Trophy, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  Award, 
  HelpCircle, 
  ArrowRight, 
  Building2, 
  Coins, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Search,
  ExternalLink,
  Layers,
  Star,
  DollarSign
} from 'lucide-react';
import { FAQItem, Team } from '../types';
import { INITIAL_FAQS } from '../data/initialData';

interface PublicWebsiteProps {
  onStartRegistration: () => void;
  teams: Team[];
}


export const PublicWebsite: React.FC<PublicWebsiteProps> = ({
  onStartRegistration,
  teams
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'rules' | 'timeline' | 'prizes' | 'faqs' | 'pastWinners'>('overview');
  const [faqSearch, setFaqSearch] = useState('');

  const filteredFaqs = INITIAL_FAQS.filter(f => 
    f.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
    f.answer.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-16">
      
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-indigo-950 text-white border border-indigo-900 p-8 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-pink-500/20 border border-pink-500/30 text-pink-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Vadodara District level Entrepreneurship & Field Competition 2026</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Turn Business Ideas Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-indigo-300">Real Field Profit</span>
          </h1>

          <p className="text-base sm:text-lg text-indigo-100 font-medium leading-relaxed">
            The ultimate 3-round student competition evaluating team execution, field sales, gross margin financial auditing, and 50-point jury evaluation.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onStartRegistration}
              className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:opacity-95 text-white font-black text-sm transition shadow-xl shadow-pink-500/30"
            >
              <span>Register Team Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab('rules')}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-700/60 text-white font-bold text-sm transition shadow-md"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>50-Pt Marking Scheme</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-indigo-900/80">
            <div>
              <div className="text-2xl font-black text-amber-300">₹10 Lakhs+</div>
              <div className="text-xs text-indigo-200">Total Seed Pool</div>
            </div>
            <div>
              <div className="text-2xl font-black text-pink-400">3 Rounds</div>
              <div className="text-xs text-indigo-200">Field & Jury Stages</div>
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-400">50 Points</div>
              <div className="text-xs text-indigo-200">Standardized Marking</div>
            </div>
            <div>
              <div className="text-2xl font-black text-indigo-300">QR Verified</div>
              <div className="text-xs text-indigo-200">Official Certificates</div>
            </div>
          </div>

        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2 border-b border-slate-200">
        {[
          { id: 'overview', label: 'Overview & Process', icon: <Layers className="w-4 h-4" /> },
          { id: 'rules', label: '50-Pt Marking Scheme', icon: <Award className="w-4 h-4" /> },
          { id: 'timeline', label: 'Timeline & Rounds', icon: <Calendar className="w-4 h-4" /> },
          { id: 'prizes', label: 'Prizes & Grants', icon: <Coins className="w-4 h-4" /> },
          { id: 'faqs', label: 'FAQ & Help', icon: <HelpCircle className="w-4 h-4" /> },
          { id: 'pastWinners', label: 'Hall of Fame / Leaderboard', icon: <Trophy className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-full font-bold text-xs whitespace-nowrap transition ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB CONTENT 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-10">
          
          {/* 3 Rounds Workflow Cards */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-500" />
              <span>3-Round Competition Workflow</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 font-black text-lg flex items-center justify-center">
                  R1
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Round 1: Idea Screening</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Document submission, college permission verification, and Gemini AI duplicate detection & feasibility scoring. Qualified teams get assigned stall workspace locations.
                </p>
                <div className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">Threshold: Top 60% qualify</div>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black text-lg flex items-center justify-center">
                  R2
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Round 2: Field Performance</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Real field sales activity! Teams operate campus stalls, generate gross earnings, record expenses with student volunteers, and undergo financial auditing.
                </p>
                <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">Gross Margin & Profit Audited</div>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 font-black text-lg flex items-center justify-center">
                  R3
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Round 3: Grand Jury Pitch</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Top finalists present their field profitability and business model justification before the Jury panel. 50-point score auto-tabulation and digital signing.
                </p>
                <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">Seed Fund Grants & Trophy</div>
              </div>

            </div>
          </div>

          {/* Key ERP Modules Showcase */}
          <div className="p-8 rounded-2xl bg-slate-900 text-white space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              <span>Full Competition ERP Capabilities</span>
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                <div className="font-bold text-amber-400 mb-1">Auto Registration ID & QR</div>
                <div className="text-slate-400 text-[11px]">Instant QR ID generation for team leaders & members</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                <div className="font-bold text-indigo-400 mb-1">Field Activity Manager</div>
                <div className="text-slate-400 text-[11px]">11 field parameters logged by assigned volunteers</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                <div className="font-bold text-emerald-400 mb-1">50-Pt Jury Scoring Engine</div>
                <div className="text-slate-400 text-[11px]">Auto-sum sliders with digital signature verification</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                <div className="font-bold text-purple-400 mb-1">Auditor Financial Verification</div>
                <div className="text-slate-400 text-[11px]">Income & expense audit ledger with fraud safeguards</div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT 2: 50-POINT MARKING SCHEME */}
      {activeTab === 'rules' && (
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div>
            <div className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-1">Official Evaluation Criteria</div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">The Exact 50-Point Marking Breakdown</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Every judge uses this standardized mathematical evaluation scheme across all 3 competition rounds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex justify-between items-center">
              <div>
                <div className="font-extrabold text-sm text-emerald-900 dark:text-emerald-200">1. Gross Profit Margin</div>
                <div className="text-xs text-emerald-700 dark:text-emerald-400">Audited ratio of field sales vs cost of goods sold</div>
              </div>
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">20 Pts</div>
            </div>

            <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex justify-between items-center">
              <div>
                <div className="font-extrabold text-sm text-indigo-900 dark:text-indigo-200">2. Net Field Profit</div>
                <div className="text-xs text-indigo-700 dark:text-indigo-400">Final verified net profit banked during field sales</div>
              </div>
              <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">5 Pts</div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex justify-between items-center">
              <div>
                <div className="font-extrabold text-sm text-amber-900 dark:text-amber-200">3. Team Coordination</div>
                <div className="text-xs text-amber-700 dark:text-amber-400">Role delegation, booth management, and punctuality</div>
              </div>
              <div className="text-2xl font-black text-amber-600 dark:text-amber-400">5 Pts</div>
            </div>

            <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 flex justify-between items-center">
              <div>
                <div className="font-extrabold text-sm text-purple-900 dark:text-purple-200">4. Team Engagement</div>
                <div className="text-xs text-purple-700 dark:text-purple-400">Field pitch enthusiasm, visitor interaction, & outreach</div>
              </div>
              <div className="text-2xl font-black text-purple-600 dark:text-purple-400">5 Pts</div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex justify-between items-center">
              <div>
                <div className="font-extrabold text-sm text-blue-900 dark:text-blue-200">5. Customer Satisfaction Rating</div>
                <div className="text-xs text-blue-700 dark:text-blue-400">Verified customer feedback forms logged by volunteer</div>
              </div>
              <div className="text-2xl font-black text-blue-600 dark:text-blue-400">5 Pts</div>
            </div>

            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex justify-between items-center">
              <div>
                <div className="font-extrabold text-sm text-rose-900 dark:text-rose-200">6. Business Model Justification</div>
                <div className="text-xs text-rose-700 dark:text-rose-400">Feasibility, innovation edge, and scalable growth plan</div>
              </div>
              <div className="text-2xl font-black text-rose-600 dark:text-rose-400">5 Pts</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex justify-between items-center md:col-span-2">
              <div>
                <div className="font-extrabold text-sm text-slate-900 dark:text-slate-100">7. Self Evaluation & Financial Presentation</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">Reflection accuracy, pitch clarity, and unit economic understanding</div>
              </div>
              <div className="text-2xl font-black text-slate-800 dark:text-slate-200">5 Pts</div>
            </div>

          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs flex items-center justify-between">
            <span className="font-bold">TOTAL MAXIMUM EVALUATION SCORE</span>
            <span className="text-xl font-black text-amber-400">50 POINTS</span>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: TIMELINE */}
      {activeTab === 'timeline' && (
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-500" />
            <span>Official Competition Timeline</span>
          </h2>

          <div className="relative border-l-2 border-indigo-500/30 pl-6 space-y-8 ml-3">
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900"></div>
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">AUG 01 - AUG 15</div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Online Team & College Registration</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">Upload business pitch, college permission letter, and complete fee verification.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-2 border-white dark:border-slate-900"></div>
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">AUG 16 - AUG 18</div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Round 1 Screening & Stall Allocation</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">AI feasibility check, document audit, and stall space assignment.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-amber-500 border-2 border-white dark:border-slate-900"></div>
              <div className="text-xs font-bold text-amber-600 dark:text-amber-400">AUG 20 - AUG 22</div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Round 2 Field Activity & Sales Execution</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">Live campus stalls, customer ratings, volunteer reports, and auditor verification.</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-purple-500 border-2 border-white dark:border-slate-900"></div>
              <div className="text-xs font-bold text-purple-600 dark:text-purple-400">AUG 25</div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Round 3 Jury Pitch & Grand Winner Declaration</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">Final presentation, 50-point score announcement, and trophy ceremony.</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: PRIZES */}
      {activeTab === 'prizes' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-gradient-to-b from-amber-500/10 to-amber-600/5 border border-amber-500/30 text-center space-y-3">
            <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
            <h3 className="text-xl font-black text-amber-400">1st Place Grand Winner</h3>
            <div className="text-3xl font-black text-slate-900 dark:text-white">₹ 5,000,000</div>
            <p className="text-xs text-slate-600 dark:text-slate-300">Seed Equity Fund Grant + National Trophy + Incubation Access</p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-400/10 to-slate-500/5 border border-slate-400/30 text-center space-y-3">
            <Award className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-xl font-black text-slate-300">1st Runner Up</h3>
            <div className="text-3xl font-black text-slate-900 dark:text-white">₹ 3,000,000</div>
            <p className="text-xs text-slate-600 dark:text-slate-300">Seed Fund Grant + Runner Up Shield + Mentorship</p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-b from-amber-700/10 to-amber-800/5 border border-amber-700/30 text-center space-y-3">
            <Star className="w-12 h-12 text-amber-600 mx-auto" />
            <h3 className="text-xl font-black text-amber-600">2nd Runner Up</h3>
            <div className="text-3xl font-black text-slate-900 dark:text-white">₹ 2,000,000</div>
            <p className="text-xs text-slate-600 dark:text-slate-300">Innovation Grant + Merit Trophy + Acceleration Support</p>
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: FAQS */}
      {activeTab === 'faqs' && (
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={faqSearch}
                onChange={e => setFaqSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{faq.question}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-500 font-semibold">{faq.category}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 6: TEAMS & STANDINGS */}
      {activeTab === 'pastWinners' && (
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>Vadodara District Competition Teams & Field Metrics</span>
              </h2>
              <p className="text-xs text-slate-500">Official district standings ordered by Net Profit and Jury Evaluation (50-Pt System)</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 font-bold text-xs border border-indigo-200">
              Vadodara District 2026
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 text-slate-600 font-extrabold uppercase text-[10px]">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Team & Institution</th>
                  <th className="py-3 px-4">Current Round</th>
                  <th className="py-3 px-4">Gross Sales</th>
                  <th className="py-3 px-4">Net Profit</th>
                  <th className="py-3 px-4">Jury Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {[...teams]
                  .sort((a, b) => b.netProfit - a.netProfit)
                  .map((item, idx) => (
                    <tr key={item.id} className="hover:bg-indigo-50/50 transition">
                      <td className="py-3.5 px-4 font-black">
                        <span className={`w-7 h-7 rounded-full inline-flex items-center justify-center text-xs font-black ${
                          idx === 0 ? 'bg-amber-400 text-slate-950' : idx === 1 ? 'bg-slate-300 text-slate-900' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          #{idx + 1}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-extrabold text-slate-900 text-sm">{item.name}</div>
                        <div className="text-[11px] text-slate-500">{item.college}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 font-bold text-[10px]">
                          {item.currentRound}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-800">₹{item.totalGrossEarnings}</td>
                      <td className="py-3.5 px-4 font-bold text-emerald-700">₹{item.netProfit}</td>
                      <td className="py-3.5 px-4 font-bold text-amber-600">{item.avgScore} / 50 pts</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
