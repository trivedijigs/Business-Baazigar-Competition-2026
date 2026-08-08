import { Team, VolunteerUser, JudgeUser, CoordinatorUser, FAQItem, SystemNotification, NodalOfficer } from '../types';

export const INITIAL_TEAMS: Team[] = [
  {
    id: 'team-101',
    registrationCode: 'CMP-2026-101',
    name: 'EcoCraft Innovators',
    college: 'National Institute of Technology',
    category: 'Tech & Product',
    ideaTitle: 'Solar-Powered Upcycled Planters & Micro-Farming Kits',
    ideaDescription: 'Designing automated smart micro-planters manufactured from 100% ocean plastic waste, integrated with low-cost IoT soil moisture sensors.',
    workspaceLocation: 'Stall A-12, Main Pavilion Campus',
    leaderName: 'Aarav Sharma',
    leaderEmail: 'aarav.sharma@nit.edu',
    leaderPhone: '+91 98765 43210',
    paymentStatus: 'Paid',
    paymentRef: 'TXN-998877112',
    currentRound: 'Round 2 (Performance)',
    promotedToNextRound: true,
    volunteerAssigned: 'Vol-01 (Rohan Verma)',
    avgScore: 44.5,
    totalGrossEarnings: 18500,
    totalExpenses: 6200,
    netProfit: 12300,
    members: [
      { id: 'm1', name: 'Aarav Sharma', email: 'aarav@nit.edu', phone: '+91 98765 43210', role: 'Leader', college: 'NIT', idCardUploaded: true },
      { id: 'm2', name: 'Priya Mehta', email: 'priya@nit.edu', phone: '+91 98765 43211', role: 'Member', college: 'NIT', idCardUploaded: true },
      { id: 'm3', name: 'Karan Patel', email: 'karan@nit.edu', phone: '+91 98765 43212', role: 'Member', college: 'NIT', idCardUploaded: true }
    ],
    documentsUploaded: {
      businessPitch: true,
      financialSheet: true,
      identityProof: true,
      permissionLetter: true
    },
    scores: [
      {
        judgeId: 'judge-1',
        judgeName: 'Dr. Vikramaditya Rao',
        teamCoordination: 4.8,
        teamEngagement: 4.7,
        customerRating: 4.9,
        grossMargin: 18.0,
        netProfit: 4.8,
        businessJustification: 4.5,
        selfEvaluation: 4.6,
        totalScore: 46.3,
        remarks: 'Exceptional gross margin performance and excellent field team coordination. Strong customer feedback.',
        digitalSignature: 'SIG-DR-RAO-9821',
        evaluatedAt: '2026-08-06 14:30'
      },
      {
        judgeId: 'judge-2',
        judgeName: 'Prof. Sangeeta Nair',
        teamCoordination: 4.5,
        teamEngagement: 4.5,
        customerRating: 4.6,
        grossMargin: 16.5,
        netProfit: 4.5,
        businessJustification: 4.2,
        selfEvaluation: 4.0,
        totalScore: 42.8,
        remarks: 'Solid execution. Well audited financial records.',
        digitalSignature: 'SIG-PROF-NAIR-3312',
        evaluatedAt: '2026-08-06 16:15'
      }
    ],
    fieldActivities: [
      {
        id: 'fa-1',
        teamId: 'team-101',
        volunteerId: 'vol-1',
        volunteerName: 'Rohan Verma',
        date: '2026-08-06',
        grossEarnings: 18500,
        expenses: 6200,
        netProfit: 12300,
        locationName: 'Main Campus Plaza - Stall 12',
        customerFeedbackCount: 42,
        avgCustomerRating: 4.8,
        volunteerFeedback: 'Punctual, highly energetic team. Sold out 80% stock by 3 PM.',
        auditorFeedback: 'Receipts verified. 100% matched cash register & digital payments.',
        judgeFeedback: 'Top contender in sustainability category.',
        photos: []
      }
    ],
    aiVerification: {
      score: 92,
      viability: 'High - Strong demand for affordable eco-urban gardening solutions.',
      uniqueness: 'Very High - Proprietary upcycled blend with IoT sensor integration.',
      feedback: 'Excellent unit economics. Expand B2B corporate gifting channels.',
      duplicateRisk: 'Low'
    }
  },
  {
    id: 'team-102',
    registrationCode: 'CMP-2026-102',
    name: 'AgriPulse Analytics',
    college: 'State Agricultural University',
    category: 'Food & Agro',
    ideaTitle: 'Portable Soil NPK & pH Instant Analyzer',
    ideaDescription: 'Handheld spectral analyzer providing instant soil health reports to farmers via a smartphone Bluetooth app.',
    workspaceLocation: 'Stall B-04, Agro Pavilion',
    leaderName: 'Neha Gupta',
    leaderEmail: 'neha.agri@sau.edu',
    leaderPhone: '+91 98123 45678',
    paymentStatus: 'Paid',
    paymentRef: 'TXN-998877113',
    currentRound: 'Round 2 (Performance)',
    promotedToNextRound: true,
    volunteerAssigned: 'Vol-02 (Ananya Roy)',
    avgScore: 42.1,
    totalGrossEarnings: 14200,
    totalExpenses: 4800,
    netProfit: 9400,
    members: [
      { id: 'm4', name: 'Neha Gupta', email: 'neha@sau.edu', phone: '+91 98123 45678', role: 'Leader', college: 'SAU', idCardUploaded: true },
      { id: 'm5', name: 'Siddharth Joshi', email: 'sid@sau.edu', phone: '+91 98123 45679', role: 'Member', college: 'SAU', idCardUploaded: true }
    ],
    documentsUploaded: {
      businessPitch: true,
      financialSheet: true,
      identityProof: true,
      permissionLetter: true
    },
    scores: [
      {
        judgeId: 'judge-1',
        judgeName: 'Dr. Vikramaditya Rao',
        teamCoordination: 4.2,
        teamEngagement: 4.4,
        customerRating: 4.5,
        grossMargin: 15.0,
        netProfit: 4.2,
        businessJustification: 4.8,
        selfEvaluation: 4.5,
        totalScore: 41.6,
        remarks: 'Great agricultural impact. High technical justification.',
        digitalSignature: 'SIG-DR-RAO-9822',
        evaluatedAt: '2026-08-06 15:00'
      }
    ],
    fieldActivities: [
      {
        id: 'fa-2',
        teamId: 'team-102',
        volunteerId: 'vol-2',
        volunteerName: 'Ananya Roy',
        date: '2026-08-06',
        grossEarnings: 14200,
        expenses: 4800,
        netProfit: 9400,
        locationName: 'Agro Pavilion Stall 04',
        customerFeedbackCount: 35,
        avgCustomerRating: 4.6,
        volunteerFeedback: 'Demonstrated product to 120 visitors.',
        auditorFeedback: 'Verified sales ledger.',
        photos: []
      }
    ],
    aiVerification: {
      score: 88,
      viability: 'High',
      uniqueness: 'High',
      feedback: 'Scalable software subscription model possible.',
      duplicateRisk: 'Low'
    }
  },
  {
    id: 'team-103',
    registrationCode: 'CMP-2026-103',
    name: 'NeuroVibe Wearables',
    college: 'City Engineering College',
    category: 'Tech & Product',
    ideaTitle: 'Haptic Feedback Sleeve for Post-Stroke Rehabilitation',
    ideaDescription: 'Wearable sleeve delivering neuromuscular stimulation guided by AI motion tracking.',
    workspaceLocation: 'Stall C-09, HealthTech Zone',
    leaderName: 'Rajesh Kumar',
    leaderEmail: 'rajesh@cityeng.edu',
    leaderPhone: '+91 97654 32109',
    paymentStatus: 'Paid',
    paymentRef: 'TXN-998877114',
    currentRound: 'Round 1 (Screening)',
    promotedToNextRound: false,
    volunteerAssigned: 'Vol-03 (Kabir Singh)',
    avgScore: 36.5,
    totalGrossEarnings: 8200,
    totalExpenses: 5100,
    netProfit: 3100,
    members: [
      { id: 'm6', name: 'Rajesh Kumar', email: 'rajesh@cityeng.edu', phone: '+91 97654 32109', role: 'Leader', college: 'City Eng', idCardUploaded: true }
    ],
    documentsUploaded: {
      businessPitch: true,
      financialSheet: false,
      identityProof: true,
      permissionLetter: true
    },
    scores: [
      {
        judgeId: 'judge-2',
        judgeName: 'Prof. Sangeeta Nair',
        teamCoordination: 3.8,
        teamEngagement: 3.5,
        customerRating: 3.9,
        grossMargin: 12.0,
        netProfit: 3.0,
        businessJustification: 4.5,
        selfEvaluation: 3.8,
        totalScore: 34.5,
        remarks: 'Promising technology but financial proof-of-sales needs improvement.',
        digitalSignature: 'SIG-PROF-NAIR-3315',
        evaluatedAt: '2026-08-06 17:00'
      }
    ],
    fieldActivities: [],
    aiVerification: {
      score: 79,
      viability: 'Medium - Requires medical certifications.',
      uniqueness: 'High',
      feedback: 'Needs clinical trial partnerships.',
      duplicateRisk: 'Low'
    }
  },
  {
    id: 'team-104',
    registrationCode: 'CMP-2026-104',
    name: 'Crafted Artisans Co.',
    college: 'National School of Design',
    category: 'Creative & Design',
    ideaTitle: 'Handcrafted Heritage Textile Home Decor',
    ideaDescription: 'Direct-to-consumer sustainable artisan-made rugs, tapestries, and ceramics empowering rural weavers.',
    workspaceLocation: 'Stall D-01, Artisan Square',
    leaderName: 'Meera Deshmukh',
    leaderEmail: 'meera@nsd.edu',
    leaderPhone: '+91 96543 21098',
    paymentStatus: 'Paid',
    paymentRef: 'TXN-998877115',
    currentRound: 'Round 3 (Final)',
    promotedToNextRound: true,
    volunteerAssigned: 'Vol-01 (Rohan Verma)',
    avgScore: 47.2,
    totalGrossEarnings: 31200,
    totalExpenses: 8400,
    netProfit: 22800,
    members: [
      { id: 'm7', name: 'Meera Deshmukh', email: 'meera@nsd.edu', phone: '+91 96543 21098', role: 'Leader', college: 'NSD', idCardUploaded: true },
      { id: 'm8', name: 'Kabir Das', email: 'kabir@nsd.edu', phone: '+91 96543 21099', role: 'Member', college: 'NSD', idCardUploaded: true }
    ],
    documentsUploaded: {
      businessPitch: true,
      financialSheet: true,
      identityProof: true,
      permissionLetter: true
    },
    scores: [
      {
        judgeId: 'judge-1',
        judgeName: 'Dr. Vikramaditya Rao',
        teamCoordination: 5.0,
        teamEngagement: 5.0,
        customerRating: 4.9,
        grossMargin: 19.5,
        netProfit: 5.0,
        businessJustification: 4.8,
        selfEvaluation: 4.8,
        totalScore: 49.0,
        remarks: 'Outstanding profit performance and impeccable booth presentation!',
        digitalSignature: 'SIG-DR-RAO-9825',
        evaluatedAt: '2026-08-07 10:00'
      }
    ],
    fieldActivities: [
      {
        id: 'fa-3',
        teamId: 'team-104',
        volunteerId: 'vol-1',
        volunteerName: 'Rohan Verma',
        date: '2026-08-06',
        grossEarnings: 31200,
        expenses: 8400,
        netProfit: 22800,
        locationName: 'Artisan Square Stall 01',
        customerFeedbackCount: 88,
        avgCustomerRating: 4.95,
        volunteerFeedback: 'Highest footfall stall in entire pavilion.',
        auditorFeedback: 'Verified. All payments banked.',
        photos: []
      }
    ],
    aiVerification: {
      score: 96,
      viability: 'Very High',
      uniqueness: 'High',
      feedback: 'Excellent gross profit margin and immediate cash flow.',
      duplicateRisk: 'Low'
    }
  }
];

export const INITIAL_VOLUNTEERS: VolunteerUser[] = [
  { id: 'vol-1', name: 'Rohan Verma', email: 'rohan.v@campus.edu', phone: '+91 91111 22222', college: 'NIT', assignedTeamId: 'team-101', assignedTeamName: 'EcoCraft Innovators', attendanceMarkedToday: true },
  { id: 'vol-2', name: 'Ananya Roy', email: 'ananya.r@campus.edu', phone: '+91 91111 33333', college: 'SAU', assignedTeamId: 'team-102', assignedTeamName: 'AgriPulse Analytics', attendanceMarkedToday: true },
  { id: 'vol-3', name: 'Kabir Singh', email: 'kabir.s@campus.edu', phone: '+91 91111 44444', college: 'City Eng', assignedTeamId: 'team-103', assignedTeamName: 'NeuroVibe Wearables', attendanceMarkedToday: false }
];

export const INITIAL_JUDGES: JudgeUser[] = [
  { id: 'judge-1', name: 'Dr. Vikramaditya Rao', email: 'v.rao@venturefund.com', designation: 'Partner', organization: 'Apex Venture Capital', assignedTeams: ['team-101', 'team-102', 'team-104'] },
  { id: 'judge-2', name: 'Prof. Sangeeta Nair', email: 'sangeeta.nair@iim.ac.in', designation: 'Head of Innovation', organization: 'IIM Entrepreneurship Center', assignedTeams: ['team-101', 'team-103'] }
];

export const INITIAL_COORDINATORS: CoordinatorUser[] = [
  { id: 'coord-1', name: 'Prof. R. K. Mishra', email: 'mishra.program@grandcomp.org', phone: '+91 98980 00001', category: 'program', assignedCount: 45 },
  { id: 'coord-2', name: 'Deepak Sharma', email: 'deepak.judges@grandcomp.org', phone: '+91 98980 00002', category: 'judges', assignedCount: 12 },
  { id: 'coord-3', name: 'Pooja Hegde', email: 'pooja.volunteer@grandcomp.org', phone: '+91 98980 00003', category: 'volunteer', assignedCount: 30 },
  { id: 'coord-4', name: 'Sanjay Jain', email: 'sanjay.finance@grandcomp.org', phone: '+91 98980 00004', category: 'finance', assignedCount: 4 },
  { id: 'coord-5', name: 'Vikram Bose', email: 'vikram.audit@grandcomp.org', phone: '+91 98980 00005', category: 'audit', assignedCount: 2 }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  { id: 'n-1', type: 'Email', recipientRole: 'Team Leader', recipientName: 'Aarav Sharma', title: 'Round 2 Promotion Confirmation', message: 'Congratulations! EcoCraft Innovators has qualified for Round 2 Performance Evaluation.', timestamp: '2026-08-06 18:00', status: 'Sent' },
  { id: 'n-2', type: 'WhatsApp', recipientRole: 'Judge', recipientName: 'Dr. Vikramaditya Rao', title: 'Judge Slot Reminder', message: 'Dear Dr. Rao, your scoring session for Round 2 starts at 14:00 today.', timestamp: '2026-08-07 08:30', status: 'Sent' },
  { id: 'n-3', type: 'SMS', recipientRole: 'Volunteer', recipientName: 'Rohan Verma', title: 'Field Activity Duty', message: 'Please report to Stall A-12 at 09:00 AM for attendance.', timestamp: '2026-08-07 08:00', status: 'Sent' }
];

export const INITIAL_FAQS: FAQItem[] = [
  { category: 'Registration', question: 'Who can participate in the Vadodara District level Competition?', answer: 'Undergraduate, Postgraduate, and PhD students currently enrolled in any recognized college/university in Vadodara district or early-stage student startups based in Vadodara (up to 2 years since incubation).' },
  { category: 'Evaluation', question: 'How is the 50-point evaluation calculated?', answer: 'The marking scheme is strictly divided into 7 parameters: Team Coordination (5), Team Engagement (5), Customer Rating (5), Gross Margin (20), Net Profit (5), Business Justification (5), and Self Evaluation (5).' },
  { category: 'Rounds', question: 'What happens across the 3 Competition Rounds?', answer: 'Round 1 is initial screening & idea verification. Round 2 is live field sales & performance evaluation on campus/stalls. Round 3 is final jury pitch & winner declaration.' },
  { category: 'Financials', question: 'Who verifies the gross earnings and expenses?', answer: 'Official Student Volunteers record field sales daily, which are then audited and digitally signed off by the Finance Auditor panel.' },
  { category: 'Certificates', question: 'How can external parties verify certificates?', answer: 'Every certificate features an anti-tamper QR Code that links directly to the official Competition ERP verification portal.' }
];

export const INITIAL_NODAL_OFFICERS: NodalOfficer[] = [
  {
    id: 'nodal-1',
    registrationCode: 'NODAL-VAD-2026-001',
    name: 'Dr. Jayesh Mehta',
    designation: 'Nodal Officer & Faculty Coordinator',
    department: 'Faculty of Technology & Engineering',
    college: 'Maharaja Sayajirao University of Baroda',
    email: 'jayesh.mehta@msu.ac.in',
    phone: '+91 98240 11223',
    employeeId: 'MSU-FAC-4082',
    nominatedTeamsCount: 5,
    registeredAt: '2026-08-01 10:00',
    status: 'Approved'
  },
  {
    id: 'nodal-2',
    registrationCode: 'NODAL-VAD-2026-002',
    name: 'Prof. Smita Trivedi',
    designation: 'Head of E-Cell / Nodal Coordinator',
    department: 'Department of Business Administration',
    college: 'Parul University Vadodara',
    email: 'smita.trivedi@paruluniversity.ac.in',
    phone: '+91 98981 44556',
    employeeId: 'PU-NODAL-1029',
    nominatedTeamsCount: 4,
    registeredAt: '2026-08-02 11:30',
    status: 'Approved'
  },
  {
    id: 'nodal-3',
    registrationCode: 'NODAL-VAD-2026-003',
    name: 'Dr. Rajesh Patel',
    designation: 'Dean Student Affairs & Nodal Officer',
    department: 'School of Management',
    college: 'ITM Universe Vadodara',
    email: 'rajesh.patel@itm.edu.in',
    phone: '+91 97230 88990',
    employeeId: 'ITM-FAC-201',
    nominatedTeamsCount: 2,
    registeredAt: '2026-08-04 14:15',
    status: 'Approved'
  }
];

