export type UserRole = 
  | 'public'
  | 'team'
  | 'volunteer'
  | 'judge'
  | 'auditor'
  | 'coordinator'
  | 'admin';

export type CoordinatorCategory = 
  | 'judges'
  | 'volunteer'
  | 'finance'
  | 'institution'
  | 'logistics'
  | 'food'
  | 'sponsorship'
  | 'audit'
  | 'program';

export type RoundStatus = 
  | 'Round 1 (Screening)'
  | 'Round 2 (Performance)'
  | 'Round 3 (Final)'
  | 'Winner Announced';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Leader' | 'Member';
  college: string;
  idCardUploaded: boolean;
}

export interface EvaluationScore {
  judgeId: string;
  judgeName: string;
  teamCoordination: number; // Max 5
  teamEngagement: number;   // Max 5
  customerRating: number;   // Max 5
  grossMargin: number;      // Max 20
  netProfit: number;        // Max 5
  businessJustification: number; // Max 5
  selfEvaluation: number;   // Max 5
  totalScore: number;       // Max 50
  remarks: string;
  digitalSignature: string;
  evaluatedAt: string;
}

export interface FieldActivityRecord {
  id: string;
  teamId: string;
  volunteerId: string;
  volunteerName: string;
  date: string;
  grossEarnings: number;
  expenses: number;
  netProfit: number;
  locationName: string;
  customerFeedbackCount: number;
  avgCustomerRating: number;
  volunteerFeedback: string;
  auditorFeedback?: string;
  judgeFeedback?: string;
  photos: string[];
}

export interface FinancialEntry {
  id: string;
  teamId: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  description: string;
  verified: boolean;
  enteredBy: string;
  timestamp: string;
}

export interface AuditVerification {
  teamId: string;
  grossIncome: number;
  totalExpense: number;
  netProfit: number;
  status: 'verified' | 'pending' | 'flagged';
  remarks: string;
  auditorName: string;
  lastAudited: string;
}

export interface Team {
  id: string;
  registrationCode: string;
  name: string;
  college: string;
  registrationType?: 'Individual' | 'College Nominated';
  nodalOfficerName?: string;
  nodalOfficerEmail?: string;
  category: 'Tech & Product' | 'Food & Agro' | 'Social Innovation' | 'Services & Retail' | 'Creative & Design';
  ideaTitle: string;
  ideaDescription: string;
  workspaceLocation: string;
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string;
  members: TeamMember[];
  paymentStatus: 'Paid' | 'Pending';
  paymentRef?: string;
  currentRound: RoundStatus;
  promotedToNextRound: boolean;
  volunteerAssigned?: string;
  scores: EvaluationScore[];
  avgScore: number;
  totalGrossEarnings: number;
  totalExpenses: number;
  netProfit: number;
  aiVerification?: {
    score: number;
    viability: string;
    uniqueness: string;
    feedback: string;
    duplicateRisk: 'Low' | 'Medium' | 'High';
  };
  fieldActivities: FieldActivityRecord[];
  documentsUploaded: {
    businessPitch: boolean;
    financialSheet: boolean;
    identityProof: boolean;
    permissionLetter: boolean;
  };
}

export interface CoordinatorUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: CoordinatorCategory;
  assignedCount: number;
}

export interface VolunteerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  assignedTeamId?: string;
  assignedTeamName?: string;
  attendanceMarkedToday: boolean;
}

export interface JudgeUser {
  id: string;
  name: string;
  email: string;
  designation: string;
  organization: string;
  assignedTeams: string[];
}

export interface Certificate {
  id: string;
  recipientName: string;
  recipientRole: 'Participant' | 'Volunteer' | 'Judge' | 'Coordinator' | 'Winner' | 'Sponsor';
  teamName?: string;
  collegeName?: string;
  competitionYear: string;
  issueDate: string;
  qrVerificationHash: string;
  title: string;
}

export interface SystemNotification {
  id: string;
  type: 'Email' | 'SMS' | 'WhatsApp' | 'Push';
  recipientRole: string;
  recipientName: string;
  title: string;
  message: string;
  timestamp: string;
  status: 'Sent' | 'Failed';
}

export interface AuditLog {
  id: string;
  userName: string;
  role: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

// Custom Template Types
export type TemplateType = 'email' | 'certificate';

export interface TemplateStyleOptions {
  themeColor?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'purple' | 'cyan';
  borderStyle?: 'classic-gold' | 'modern-gradient' | 'minimal-dark' | 'royal-seal';
  fontStyle?: 'serif' | 'sans' | 'mono';
  headerLogo?: boolean;
  badgeText?: string;
  signatureTitle?: string;
}

export interface CustomTemplate {
  id: string;
  name: string;
  type: TemplateType;
  category: 'Registration' | 'Round Promotion' | 'Field Report' | 'Jury Evaluation' | 'Winner Award' | 'Participation Certificate' | 'Volunteer Honor' | 'Judge Gratitude';
  subject?: string; // For Email templates
  body: string; // Plain/markdown text with dynamic merge tags like {{recipientName}}, {{teamName}}
  styleOptions?: TemplateStyleOptions;
  lastModified: string;
  isDefault?: boolean;
}

export interface NodalOfficer {
  id: string;
  registrationCode: string;
  name: string;
  designation: string;
  department: string;
  college: string;
  email: string;
  phone: string;
  employeeId: string;
  nominatedTeamsCount?: number;
  registeredAt: string;
  status: 'Approved' | 'Pending Verification';
}

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  email: string;
  role: 'District Chief Administrator' | 'Competition Director' | 'System Security Admin';
  lastLogin?: string;
  mfaEnabled: boolean;
}
