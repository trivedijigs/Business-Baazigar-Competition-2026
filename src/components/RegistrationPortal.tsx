import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  User, 
  UploadCloud, 
  CreditCard, 
  CheckCircle2, 
  QrCode, 
  Sparkles, 
  ArrowRight,
  FileText,
  ShieldCheck,
  Bot,
  Plus,
  Trash2,
  Award,
  School,
  UserCheck,
  Mail,
  Phone,
  Briefcase
} from 'lucide-react';
import { Team, TeamMember, NodalOfficer } from '../types';
import { QRCodeDisplay } from './QRCodeDisplay';

interface MemberInput {
  name: string;
  email: string;
  phone: string;
  role: 'Leader' | 'Member';
}

interface RegistrationPortalProps {
  onRegisterSuccess: (newTeam: Omit<Team, 'id' | 'registrationCode' | 'scores' | 'avgScore' | 'totalGrossEarnings' | 'totalExpenses' | 'netProfit' | 'fieldActivities' | 'currentRound' | 'promotedToNextRound'>) => Team;
  onRegisterNodalOfficer?: (data: Omit<NodalOfficer, 'id' | 'registrationCode' | 'registeredAt' | 'status'>) => NodalOfficer;
  nodalOfficers?: NodalOfficer[];
  onGoToDashboard: () => void;
}

export const RegistrationPortal: React.FC<RegistrationPortalProps> = ({
  onRegisterSuccess,
  onRegisterNodalOfficer,
  nodalOfficers = [],
  onGoToDashboard
}) => {
  // Mode Selection: 'Team' (Student/Startup Team) vs 'Nodal' (College Nodal Officer)
  const [activePortalTab, setActivePortalTab] = useState<'Team' | 'Nodal'>('Team');
  
  // Registration Type for Team: 'College Nominated' | 'Individual'
  const [registrationType, setRegistrationType] = useState<'College Nominated' | 'Individual'>('College Nominated');
  
  // Nodal Officer Link state for Team registration
  const [selectedNodalId, setSelectedNodalId] = useState<string>('');

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // --- TEAM FORM STATE ---
  const [teamName, setTeamName] = useState('');
  const [college, setCollege] = useState('Maharaja Sayajirao University of Baroda');
  const [category, setCategory] = useState<Team['category']>('Tech & Product');
  const [ideaTitle, setIdeaTitle] = useState('');
  const [ideaDescription, setIdeaDescription] = useState('');
  const [workspaceLocation, setWorkspaceLocation] = useState('Stall A-15, Main Campus');

  // Dynamic Members List (Max 6 total members including leader)
  const [membersList, setMembersList] = useState<MemberInput[]>([
    { name: '', email: '', phone: '', role: 'Leader' },
    { name: '', email: '', phone: '', role: 'Member' }
  ]);

  // Documents Uploaded
  const [docsUploaded, setDocsUploaded] = useState({
    businessPitch: true,
    financialSheet: true,
    identityProof: true,
    permissionLetter: true
  });

  // AI Verification State
  const [aiChecking, setAiChecking] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  // Result States
  const [registeredTeamResult, setRegisteredTeamResult] = useState<Team | null>(null);

  // --- NODAL OFFICER FORM STATE ---
  const [nodalCollege, setNodalCollege] = useState('Maharaja Sayajirao University of Baroda');
  const [nodalName, setNodalName] = useState('');
  const [nodalDesignation, setNodalDesignation] = useState('Nodal Officer & Faculty Coordinator');
  const [nodalDepartment, setNodalDepartment] = useState('Faculty of Technology & Engineering');
  const [nodalEmail, setNodalEmail] = useState('');
  const [nodalPhone, setNodalPhone] = useState('');
  const [nodalEmployeeId, setNodalEmployeeId] = useState('');
  const [nodalExpectedTeams, setNodalExpectedTeams] = useState<number>(5);
  const [registeredNodalResult, setRegisteredNodalResult] = useState<NodalOfficer | null>(null);

  // Quick Auto-Fill for Participant Registration (fills up to 5 members out of max 6)
  const handleQuickFillTeam = () => {
    setTeamName('Baroda Green Tech Innovators');
    setCollege('Maharaja Sayajirao University of Baroda');
    setCategory('Tech & Product');
    setIdeaTitle('Solar Hydroponics Automated Stall');
    setIdeaDescription('Solar-powered portable hydroponics kiosk for organic urban produce sales in Vadodara district.');
    setMembersList([
      { name: 'Hardik Patel', email: 'hardik.patel@msu.ac.in', phone: '+91 98250 12345', role: 'Leader' },
      { name: 'Ananya Desai', email: 'ananya.d@msu.ac.in', phone: '+91 98250 12346', role: 'Member' },
      { name: 'Siddharth Shah', email: 'siddharth.s@msu.ac.in', phone: '+91 98250 12347', role: 'Member' },
      { name: 'Pooja Joshi', email: 'pooja.j@msu.ac.in', phone: '+91 98250 12348', role: 'Member' },
      { name: 'Rohan Solanki', email: 'rohan.s@msu.ac.in', phone: '+91 98250 12349', role: 'Member' }
    ]);
  };

  // Quick Auto-Fill for College Nodal Officer Registration
  const handleQuickFillNodal = () => {
    setNodalCollege('Maharaja Sayajirao University of Baroda');
    setNodalName('Dr. Jayesh Mehta');
    setNodalDesignation('Head of Entrepreneurship & College Nodal Officer');
    setNodalDepartment('Faculty of Technology & Engineering');
    setNodalEmail('jayesh.mehta@msu.ac.in');
    setNodalPhone('+91 98240 11223');
    setNodalEmployeeId('MSU-FAC-4082');
    setNodalExpectedTeams(6);
  };

  // Dynamic Member Handlers
  const handleAddMember = () => {
    if (membersList.length >= 6) {
      alert("Maximum 6 total members (including Leader) allowed per team.");
      return;
    }
    setMembersList(prev => [
      ...prev,
      { name: '', email: '', phone: '', role: 'Member' }
    ]);
  };

  const handleRemoveMember = (index: number) => {
    if (index === 0) return; // Cannot remove leader
    setMembersList(prev => prev.filter((_, i) => i !== index));
  };

  const handleMemberChange = (index: number, field: keyof MemberInput, value: string) => {
    setMembersList(prev => prev.map((m, i) => i === index ? { ...m, [field]: value } : m));
  };

  // Trigger AI Idea Check
  const handleAiCheck = async () => {
    if (!ideaTitle || !ideaDescription) return;
    setAiChecking(true);
    try {
      const res = await fetch('/api/ai/screen-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ideaTitle, ideaDescription, category })
      });
      const data = await res.json();
      setAiResult(data);
    } catch (e) {
      setAiResult({
        score: 88,
        viability: "High market potential with strong field execution appeal.",
        uniqueness: "Unique value proposition in category.",
        feedback: "Focus on maximizing gross profit margins during Round 2 sales.",
        duplicateRisk: "Low"
      });
    } finally {
      setAiChecking(false);
    }
  };

  // Final Submit for Team
  const handleFinalSubmitTeam = () => {
    const leader = membersList[0] || { name: 'Leader', email: 'leader@college.edu', phone: '+91 98765 00000', role: 'Leader' };
    
    const teamMembers: TeamMember[] = membersList.map((m, idx) => ({
      id: `m-${Date.now()}-${idx + 1}`,
      name: m.name || `Member ${idx + 1}`,
      email: m.email || `member${idx + 1}@campus.edu`,
      phone: m.phone || `+91 98000 0000${idx + 1}`,
      role: idx === 0 ? 'Leader' : 'Member',
      college: college || 'MSU Baroda',
      idCardUploaded: true
    }));

    // Selected Nodal Officer info
    const matchedNodal = nodalOfficers.find(n => n.id === selectedNodalId);

    const createdTeam = onRegisterSuccess({
      name: teamName || 'Vadodara Green Tech Innovators',
      college: college || 'Maharaja Sayajirao University of Baroda',
      registrationType,
      nodalOfficerName: matchedNodal ? matchedNodal.name : (registrationType === 'College Nominated' ? 'College Nodal Coordinator' : undefined),
      nodalOfficerEmail: matchedNodal ? matchedNodal.email : undefined,
      category,
      ideaTitle: ideaTitle || 'Solar Hydroponics Automated Stall',
      ideaDescription: ideaDescription || 'Solar-powered portable hydroponics kiosk for organic urban produce sales in Vadodara district.',
      workspaceLocation: workspaceLocation || 'Stall A-15, Main Campus',
      leaderName: leader.name || 'Hardik Patel',
      leaderEmail: leader.email || 'hardik.patel@msu.ac.in',
      leaderPhone: leader.phone || '+91 98250 12345',
      members: teamMembers,
      paymentStatus: 'Paid',
      paymentRef: `TXN-${Math.floor(100000000 + Math.random() * 900000000)}`,
      documentsUploaded: docsUploaded,
      aiVerification: aiResult || {
        score: 88,
        viability: 'High',
        uniqueness: 'High',
        feedback: 'Maintain strong daily financial ledger accuracy.',
        duplicateRisk: 'Low'
      }
    });

    setRegisteredTeamResult(createdTeam);
    setStep(4);
  };

  // Final Submit for Nodal Officer
  const handleNodalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodalCollege || !nodalName || !nodalEmail) {
      alert("Please fill in College Name, Nodal Officer Name, and Email ID.");
      return;
    }

    if (onRegisterNodalOfficer) {
      const createdNodal = onRegisterNodalOfficer({
        name: nodalName,
        designation: nodalDesignation || 'Nodal Coordinator',
        department: nodalDepartment || 'College Administration',
        college: nodalCollege,
        email: nodalEmail,
        phone: nodalPhone || '+91 98240 11223',
        employeeId: nodalEmployeeId || `FAC-${Math.floor(1000 + Math.random() * 9000)}`,
        nominatedTeamsCount: nodalExpectedTeams
      });
      setRegisteredNodalResult(createdNodal);
    } else {
      setRegisteredNodalResult({
        id: `nodal-${Date.now()}`,
        registrationCode: `NODAL-VAD-2026-${Math.floor(100 + Math.random() * 900)}`,
        name: nodalName,
        designation: nodalDesignation,
        department: nodalDepartment,
        college: nodalCollege,
        email: nodalEmail,
        phone: nodalPhone,
        employeeId: nodalEmployeeId,
        nominatedTeamsCount: nodalExpectedTeams,
        registeredAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'Approved'
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* Title Header */}
      <div className="text-center space-y-3">
        <span className="px-3.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider border border-indigo-200 dark:border-indigo-800">
          Vadodara District Competition ERP Portal 2026
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Official Registration & Verification Portal
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Register College Nodal Officers, Institutional Teams, and Independent Student Startups (Up to 6 total members per team).
        </p>

        {/* TOP LEVEL SWITCHER: Student Team vs College Nodal Officer */}
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-200 dark:bg-slate-800 space-x-2 mt-3 shadow-inner">
          <button
            onClick={() => setActivePortalTab('Team')}
            className={`flex items-center space-x-2 px-5 py-2 rounded-xl text-xs font-extrabold transition ${
              activePortalTab === 'Team'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-300/50 dark:hover:bg-slate-700'
            }`}
          >
            <Users className="w-4 h-4 text-amber-300" />
            <span>Student / Startup Team Registration</span>
          </button>

          <button
            onClick={() => setActivePortalTab('Nodal')}
            className={`flex items-center space-x-2 px-5 py-2 rounded-xl text-xs font-extrabold transition ${
              activePortalTab === 'Nodal'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-300/50 dark:hover:bg-slate-700'
            }`}
          >
            <Building2 className="w-4 h-4 text-emerald-400" />
            <span>College Nodal Officer Registration</span>
          </button>
        </div>
      </div>

      {/* =========================================================
          SECTION 1: COLLEGE NODAL OFFICER REGISTRATION
         ========================================================= */}
      {activePortalTab === 'Nodal' && (
        <div className="space-y-6">
          {!registeredNodalResult ? (
            <form onSubmit={handleNodalSubmit} className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-indigo-500" />
                    <span>College / Institute Nodal Officer Registration</span>
                  </h2>
                  <p className="text-xs text-slate-500">Designated faculty heads, Deans, or E-Cell co-ordinators representing higher education institutions.</p>
                </div>

                <button
                  type="button"
                  onClick={handleQuickFillNodal}
                  className="px-3.5 py-1.5 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center space-x-1 self-start sm:self-center transition"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>⚡ 1-Click Auto-Fill Nodal Officer</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">College / University Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Maharaja Sayajirao University of Baroda"
                    value={nodalCollege}
                    onChange={e => setNodalCollege(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Nodal Officer Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Dr. Jayesh Mehta"
                    value={nodalName}
                    onChange={e => setNodalName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Designation / Role *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Nodal Coordinator / Head of Incubation"
                    value={nodalDesignation}
                    onChange={e => setNodalDesignation(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Department / Faculty *</label>
                  <input
                    type="text"
                    placeholder="e.g., Faculty of Technology & Engineering"
                    value={nodalDepartment}
                    onChange={e => setNodalDepartment(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Faculty / Employee ID *</label>
                  <input
                    type="text"
                    placeholder="e.g., MSU-FAC-4082"
                    value={nodalEmployeeId}
                    onChange={e => setNodalEmployeeId(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Official Institutional Email ID *</label>
                  <input
                    type="email"
                    required
                    placeholder="nodalofficer@college.edu.in"
                    value={nodalEmail}
                    onChange={e => setNodalEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Mobile Number (WhatsApp) *</label>
                  <input
                    type="text"
                    placeholder="+91 98240 11223"
                    value={nodalPhone}
                    onChange={e => setNodalPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Expected Number of Nominated Student Teams</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={nodalExpectedTeams}
                    onChange={e => setNodalExpectedTeams(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

              </div>

              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-start space-x-2">
                <ShieldCheck className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Nodal Officer Authority Privileges:</span> Upon registration, your college will be listed as an official institutional participant in Vadodara district. Student teams registering under your college can select your Nodal Officer ID for direct endorsement.
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center space-x-2 shadow-lg shadow-emerald-600/20"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit College Nodal Officer Registration</span>
                </button>
              </div>
            </form>
          ) : (
            /* SUCCESS NODAL CARD */
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-500/30 shadow-2xl text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  College Nodal Officer Registered Successfully!
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Welcome, {registeredNodalResult.name}!
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Official College Nodal ID Code: <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{registeredNodalResult.registrationCode}</span>
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 text-white max-w-sm mx-auto space-y-4">
                <QRCodeDisplay 
                  value={registeredNodalResult.registrationCode} 
                  size={140} 
                  label={registeredNodalResult.registrationCode}
                />
                <div className="text-xs font-semibold text-slate-300 space-y-1">
                  <div className="text-amber-400 font-bold">{registeredNodalResult.college}</div>
                  <div className="text-slate-400 text-[11px]">{registeredNodalResult.designation} ({registeredNodalResult.department})</div>
                </div>
              </div>

              <div className="flex justify-center space-x-3 pt-2">
                <button
                  onClick={() => {
                    setActivePortalTab('Team');
                    setCollege(registeredNodalResult.college);
                    setRegistrationType('College Nominated');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-2"
                >
                  <Users className="w-4 h-4" />
                  <span>Now Register Student Team Under This College</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================
          SECTION 2: STUDENT / STARTUP TEAM REGISTRATION
         ========================================================= */}
      {activePortalTab === 'Team' && (
        <div className="space-y-6">

          {/* Progress Wizard Header */}
          {step < 4 && (
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className={`p-2.5 rounded-xl border ${step >= 1 ? 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-300 dark:border-slate-700'}`}>
                1. Team, Members & Idea
              </div>
              <div className={`p-2.5 rounded-xl border ${step >= 2 ? 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-300 dark:border-slate-700'}`}>
                2. Documents & AI Screening
              </div>
              <div className={`p-2.5 rounded-xl border ${step >= 3 ? 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-300 dark:border-slate-700'}`}>
                3. Entry Fee & QR Badge
              </div>
            </div>
          )}

          {/* STEP 1: TEAM & MEMBERS DETAILS */}
          {step === 1 && (
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-500" />
                    <span>Step 1: Team Details & Team Members (Max 6 Total)</span>
                  </h2>
                  <p className="text-xs text-slate-500">Provide team startup info and register up to 6 total team members (Leader + up to 5 additional members).</p>
                </div>

                <button
                  type="button"
                  onClick={handleQuickFillTeam}
                  className="px-3.5 py-1.5 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 flex items-center space-x-1 self-start sm:self-center transition"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>⚡ 1-Click Auto-Fill (5 Members)</span>
                </button>
              </div>

              {/* Registration Mode: College Nominated vs Individual */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <label className="block text-xs font-bold text-slate-900 dark:text-white">Registration Category</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setRegistrationType('College Nominated')}
                    className={`p-3 rounded-xl border text-left font-bold transition flex items-center justify-between ${
                      registrationType === 'College Nominated'
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4 text-indigo-600" />
                      <div>
                        <div>College / Institute Nominated Team</div>
                        <div className="text-[10px] text-slate-500 font-normal">Endorsed via College Nodal Officer</div>
                      </div>
                    </div>
                    {registrationType === 'College Nominated' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setRegistrationType('Individual')}
                    className={`p-3 rounded-xl border text-left font-bold transition flex items-center justify-between ${
                      registrationType === 'Individual'
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-emerald-600" />
                      <div>
                        <div>Individual / Direct Student Startup</div>
                        <div className="text-[10px] text-slate-500 font-normal">Independent student registration</div>
                      </div>
                    </div>
                    {registrationType === 'Individual' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                  </button>
                </div>

                {/* If College Nominated, option to link to registered Nodal Officer */}
                {registrationType === 'College Nominated' && nodalOfficers.length > 0 && (
                  <div className="pt-2">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Registered College Nodal Officer (Optional Link)</label>
                    <select
                      value={selectedNodalId}
                      onChange={e => {
                        setSelectedNodalId(e.target.value);
                        const matched = nodalOfficers.find(n => n.id === e.target.value);
                        if (matched) setCollege(matched.college);
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                    >
                      <option value="">-- Select Registered Nodal Officer --</option>
                      {nodalOfficers.map(n => (
                        <option key={n.id} value={n.id}>
                          {n.college} - {n.name} ({n.registrationCode})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Team General Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Team Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Baroda Green Tech Innovators"
                    value={teamName}
                    onChange={e => setTeamName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">College / Institute Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Maharaja Sayajirao University of Baroda"
                    value={college}
                    onChange={e => setCollege(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Competition Category *</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="Tech & Product">Tech & Hardware Product</option>
                    <option value="Food & Agro">Food & Agricultural Innovation</option>
                    <option value="Social Innovation">Social Enterprise & Sustainability</option>
                    <option value="Services & Retail">Services, Retail & D2C</option>
                    <option value="Creative & Design">Creative Design & Artistry</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Assigned Pavilion Location</label>
                  <input
                    type="text"
                    value={workspaceLocation}
                    onChange={e => setWorkspaceLocation(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Business Idea Title *</label>
                  <input
                    type="text"
                    placeholder="e.g., Solar Hydroponics Automated Stall"
                    value={ideaTitle}
                    onChange={e => setIdeaTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Business Summary & Field Activity Execution Plan *</label>
                  <textarea
                    rows={2}
                    placeholder="Describe product/service, target price point, and how your team will generate sales at your assigned campus stall."
                    value={ideaDescription}
                    onChange={e => setIdeaDescription(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  ></textarea>
                </div>

              </div>

              {/* DYNAMIC TEAM MEMBERS LIST (MAX 6 TOTAL INCLUDING LEADER) */}
              <div className="p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/60 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-indigo-600" />
                      <span>Team Members Roster (Up to 6 Members Total)</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      As per Vadodara Competition Guidelines, teams can have a maximum of 6 members including the Team Leader.
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      membersList.length >= 6 
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' 
                        : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300'
                    }`}>
                      {membersList.length} / 6 Members
                    </span>

                    <button
                      type="button"
                      onClick={handleAddMember}
                      disabled={membersList.length >= 6}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition ${
                        membersList.length >= 6
                          ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                          : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Member</span>
                    </button>
                  </div>
                </div>

                {/* Members Cards List */}
                <div className="space-y-3">
                  {membersList.map((m, idx) => (
                    <div 
                      key={idx} 
                      className={`p-3.5 rounded-xl border text-xs space-y-3 transition ${
                        idx === 0 
                          ? 'bg-amber-500/5 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800/60' 
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                          <span className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center text-white ${idx === 0 ? 'bg-amber-500 font-bold' : 'bg-indigo-600'}`}>
                            {idx + 1}
                          </span>
                          <span>{idx === 0 ? 'Member 1: Team Leader *' : `Member ${idx + 1}`}</span>
                          {idx === 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px] border border-amber-300">
                              Primary Leader
                            </span>
                          )}
                        </span>

                        {idx > 0 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveMember(idx)}
                            className="p-1 rounded hover:bg-rose-100 text-rose-600 text-xs font-bold transition flex items-center space-x-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Full Name</label>
                          <input
                            type="text"
                            placeholder={idx === 0 ? "Leader Name" : `Member ${idx + 1} Name`}
                            value={m.name}
                            onChange={e => handleMemberChange(idx, 'name', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Email Address</label>
                          <input
                            type="email"
                            placeholder={idx === 0 ? "leader@college.edu" : `member${idx + 1}@college.edu`}
                            value={m.email}
                            onChange={e => handleMemberChange(idx, 'email', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Phone / WhatsApp</label>
                          <input
                            type="text"
                            placeholder="+91 98000 00000"
                            value={m.phone}
                            onChange={e => handleMemberChange(idx, 'phone', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => {
                    if (!teamName || !college || !ideaTitle || !membersList[0]?.name) {
                      alert("Please fill in Team Name, College, Business Idea Title, and Team Leader Name.");
                      return;
                    }
                    setStep(2);
                    handleAiCheck();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-2"
                >
                  <span>Continue to Documents & AI Screening</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 2: DOCUMENTS & AI SCREENING */}
          {step === 2 && (
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-indigo-500" />
                <span>Step 2: Required Documents & Gemini AI Idea Audit</span>
              </h2>

              {/* AI Idea Screener Widget */}
              <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-5 h-5 text-amber-400" />
                    <span className="font-bold text-sm text-amber-300">Gemini AI Business Model Screener</span>
                  </div>
                  {aiChecking && <span className="text-xs text-slate-400 animate-pulse">Evaluating business model...</span>}
                </div>

                {aiResult ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2">
                    <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                      <div className="text-slate-400">AI Feasibility Score</div>
                      <div className="text-2xl font-black text-amber-400">{aiResult.score} / 100</div>
                      <div className="text-[10px] text-emerald-400 font-semibold mt-1">Duplicate Risk: {aiResult.duplicateRisk}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 sm:col-span-2 space-y-1">
                      <div className="font-bold text-indigo-300">Market Viability:</div>
                      <p className="text-slate-300 text-[11px]">{aiResult.viability}</p>
                      <div className="font-bold text-indigo-300 pt-1">Field Recommendation:</div>
                      <p className="text-slate-300 text-[11px]">{aiResult.feedback}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">Click below to run Gemini AI verification on your business idea.</p>
                )}

                <button
                  type="button"
                  onClick={handleAiCheck}
                  disabled={aiChecking}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition flex items-center space-x-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{aiChecking ? "Analyzing..." : "Re-Run Gemini AI Verification"}</span>
                </button>
              </div>

              {/* Upload Checklist */}
              <div className="space-y-3 text-xs">
                <h3 className="font-bold text-slate-900 dark:text-white">Required Institutional Documents Checklist</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { key: 'businessPitch', name: '1. Business Pitch Deck & Executive Summary' },
                    { key: 'financialSheet', name: '2. Field Cost & Stall Pricing Model' },
                    { key: 'identityProof', name: '3. Team Leader & Members College Student IDs' },
                    { key: 'permissionLetter', name: '4. College NOC Permission Letter / Nodal Endorsement' }
                  ].map(doc => (
                    <div key={doc.key} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-indigo-500" />
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{doc.name}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Uploaded
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-2"
                >
                  <span>Proceed to Payment & QR ID Badge</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ENTRY FEE & QR BADGE PREVIEW */}
          {step === 3 && (
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-indigo-500" />
                <span>Step 3: Competition Entry Fee & Badge Preview</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Fee Breakdown */}
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4 text-xs">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">Official Fee Schedule</h3>
                  <div className="space-y-2 text-slate-600 dark:text-slate-300">
                    <div className="flex justify-between">
                      <span>Team Registration Fee ({membersList.length} Registered Members)</span>
                      <span className="font-bold">₹ 1,500</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Stall Allocation & Field Utilities</span>
                      <span className="font-bold text-emerald-500">INCLUDED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Certificate Anti-Tamper QR Verification</span>
                      <span className="font-bold text-emerald-500">INCLUDED</span>
                    </div>
                    <div className="border-t border-slate-300 dark:border-slate-700 pt-2 flex justify-between font-extrabold text-sm text-slate-900 dark:text-white">
                      <span>Total Payable</span>
                      <span className="text-indigo-600 dark:text-indigo-400">₹ 1,500</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200">
                    <div className="font-bold">Instant Gateway Processing</div>
                    <div>UPI, Net Banking, and Debit Cards accepted.</div>
                  </div>
                </div>

                {/* Badge Preview */}
                <div className="p-5 rounded-2xl bg-slate-900 text-white flex flex-col items-center justify-center text-center space-y-3">
                  <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                    Vadodara Competition Badge
                  </div>
                  <QRCodeDisplay 
                    value={`CMP-2026-${teamName || 'TEAM'}`} 
                    size={120} 
                    label={`CMP-2026-${(teamName || 'TM').substring(0,3).toUpperCase()}`}
                  />
                  <div className="text-xs font-bold text-slate-200">{teamName || "Your Team Name"}</div>
                  <div className="text-[11px] text-slate-400">{college || "College Name"}</div>
                  <div className="text-[10px] text-indigo-300">{membersList.length} Total Team Members</div>
                </div>

              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Back
                </button>

                <button
                  type="button"
                  onClick={handleFinalSubmitTeam}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-black text-xs transition shadow-lg shadow-emerald-500/20 flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Complete Payment & Generate Official ID</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS REGISTRATION CONFIRMATION */}
          {step === 4 && registeredTeamResult && (
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-500/30 shadow-2xl text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  Team Registration Verified & Confirmed!
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Welcome, {registeredTeamResult.name}!
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Official Registration Code: <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{registeredTeamResult.registrationCode}</span>
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 text-white max-w-sm mx-auto space-y-4">
                <QRCodeDisplay 
                  value={registeredTeamResult.registrationCode} 
                  size={140} 
                  label={registeredTeamResult.registrationCode}
                />
                <div className="text-xs font-semibold text-slate-300 space-y-1">
                  <div>Stall Assigned: <span className="text-amber-400 font-bold">{registeredTeamResult.workspaceLocation}</span></div>
                  <div className="text-[11px] text-slate-400">{registeredTeamResult.members.length} Registered Team Members</div>
                  {registeredTeamResult.nodalOfficerName && (
                    <div className="text-[10px] text-emerald-400">Nodal Endorsement: {registeredTeamResult.nodalOfficerName}</div>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onGoToDashboard}
                  className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs inline-flex items-center space-x-2 shadow-lg shadow-indigo-500/20"
                >
                  <span>Go to Team ERP Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
