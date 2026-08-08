import { CustomTemplate, TemplateType } from '../types';

export const DYNAMIC_MERGE_TAGS = [
  { tag: '{{recipientName}}', label: 'Recipient Full Name', sample: 'Aarav Sharma' },
  { tag: '{{recipientRole}}', label: 'Role (Participant / Volunteer / Judge)', sample: 'Participant' },
  { tag: '{{teamName}}', label: 'Team Name', sample: 'EcoCraft Innovators' },
  { tag: '{{collegeName}}', label: 'College / Institute', sample: 'Maharaja Sayajirao University of Baroda' },
  { tag: '{{registrationCode}}', label: 'Registration ID Code', sample: 'CMP-2026-101' },
  { tag: '{{currentRound}}', label: 'Current Round Status', sample: 'Round 2 (Performance)' },
  { tag: '{{grossEarnings}}', label: 'Total Gross Sales (₹)', sample: '18,500' },
  { tag: '{{netProfit}}', label: 'Net Field Profit (₹)', sample: '12,300' },
  { tag: '{{avgScore}}', label: '50-Pt Jury Average Score', sample: '44.5 / 50' },
  { tag: '{{issueDate}}', label: 'Date of Issue', sample: '2026-08-07' },
  { tag: '{{verificationHash}}', label: 'QR Anti-Tamper Hash', sample: 'VER-ECOCRAFT-2026-99A1' },
  { tag: '{{competitionName}}', label: 'Competition Name', sample: 'Vadodara District level Entrepreneurship & Field Competition 2026' },
  { tag: '{{organizationName}}', label: 'Organizer', sample: 'Vadodara District Entrepreneurship Committee' }
];

export const DEFAULT_TEMPLATES: CustomTemplate[] = [
  {
    id: 'tpl-email-welcome',
    name: 'Team Registration Confirmation Email',
    type: 'email',
    category: 'Registration',
    subject: 'Welcome to {{competitionName}} - Team Registration Confirmed (ID: {{registrationCode}})',
    body: `Dear {{recipientName}},

Congratulations! Your team **{{teamName}}** from **{{collegeName}}** has been successfully registered for **{{competitionName}}** organized by **{{organizationName}}**.

### Registration Details:
- **Registration Code:** {{registrationCode}}
- **Current Stage:** {{currentRound}}
- **Registered Leader:** {{recipientName}}

Please log into the Participant Portal to download your official QR Digital ID Badges, access field sales ledger tools, and view the 50-Point Jury Marking Scheme.

Best of Luck!
*{{organizationName}} Steering Committee*`,
    lastModified: '2026-08-07',
    isDefault: true
  },
  {
    id: 'tpl-email-promotion',
    name: 'Round 2 Promotion & Field Deployment Announcement',
    type: 'email',
    category: 'Round Promotion',
    subject: '🎉 Congratulations {{teamName}}! Promoted to {{currentRound}} in {{competitionName}}',
    body: `Dear {{recipientName}} and Team **{{teamName}}**,

We are thrilled to inform you that following Round 1 screening, **{{teamName}}** has officially qualified and been promoted to **{{currentRound}}**!

### Outstanding Performance Metrics:
- **50-Pt Jury Rating:** {{avgScore}}
- **Audited Net Field Profit:** ₹{{netProfit}}
- **Verification Hash:** {{verificationHash}}

Please report to your assigned workspace location with your team QR ID cards. Volunteers will assist you in logging daily sales receipts.

Innovate & Excel!
*{{organizationName}} Jury & Audit Board*`,
    lastModified: '2026-08-07',
    isDefault: true
  },
  {
    id: 'tpl-cert-winner',
    name: 'Grand Champion Winner Certificate of Merit',
    type: 'certificate',
    category: 'Winner Award',
    body: `This is to certify that **{{recipientName}}** representing team **{{teamName}}** from **{{collegeName}}** has been awarded **FIRST PLACE / GRAND CHAMPION** in **{{competitionName}}**.

Demonstrating exceptional field sales strategy, gross margin discipline (Net Profit: ₹{{netProfit}}), and achieving an outstanding 50-Point Jury Score of {{avgScore}}.`,
    styleOptions: {
      themeColor: 'amber',
      borderStyle: 'classic-gold',
      fontStyle: 'serif',
      headerLogo: true,
      badgeText: 'GOLD MEDALIST • DISTRICT CHAMPION',
      signatureTitle: 'District Convener, Vadodara Entrepreneurship Committee'
    },
    lastModified: '2026-08-07',
    isDefault: true
  },
  {
    id: 'tpl-cert-participant',
    name: 'Official Participant Certificate of Excellence',
    type: 'certificate',
    category: 'Participation Certificate',
    body: `This certificate is proudly presented to **{{recipientName}}** of team **{{teamName}}** ({{collegeName}}) for active participation in **{{competitionName}}**.

Having successfully executed field sales, submitted audited ledger accounts, and evaluated under the standardized 50-Point Marking Scheme.`,
    styleOptions: {
      themeColor: 'indigo',
      borderStyle: 'modern-gradient',
      fontStyle: 'sans',
      headerLogo: true,
      badgeText: 'OFFICIAL PARTICIPANT',
      signatureTitle: 'Director of Field Operations, Vadodara'
    },
    lastModified: '2026-08-07',
    isDefault: true
  },
  {
    id: 'tpl-cert-volunteer',
    name: 'Volunteer Honor & Leadership Certificate',
    type: 'certificate',
    category: 'Volunteer Honor',
    body: `In grateful recognition of **{{recipientName}}** for exemplary leadership, dedication, and field assistance provided to participating teams during **{{competitionName}}**.

Your integrity in supervising ledger records and supporting field logistics contributed significantly to the success of this district initiative.`,
    styleOptions: {
      themeColor: 'emerald',
      borderStyle: 'royal-seal',
      fontStyle: 'sans',
      headerLogo: true,
      badgeText: 'VOLUNTEER OF DISTINCTION',
      signatureTitle: 'Head Coordinator, Field Operations'
    },
    lastModified: '2026-08-07',
    isDefault: true
  },
  {
    id: 'tpl-cert-judge',
    name: 'Distinguished Jury Member Certificate of Gratitude',
    type: 'certificate',
    category: 'Judge Gratitude',
    body: `Presented to **{{recipientName}}** in sincere appreciation for serving as a Distinguished Jury Member for **{{competitionName}}**.

Your expert evaluation across team coordination, financial gross margin analysis, and customer engagement was invaluable in determining the district winners.`,
    styleOptions: {
      themeColor: 'purple',
      borderStyle: 'classic-gold',
      fontStyle: 'serif',
      headerLogo: true,
      badgeText: 'DISTINGUISHED JURY MEMBER',
      signatureTitle: 'President, Vadodara Entrepreneurship Committee'
    },
    lastModified: '2026-08-07',
    isDefault: true
  }
];

export function renderTemplateText(templateText: string, data: Record<string, string>): string {
  if (!templateText) return '';
  let result = templateText;
  
  // Default fallback data values
  const defaultMap: Record<string, string> = {
    '{{recipientName}}': data.recipientName || 'Aarav Sharma',
    '{{recipientRole}}': data.recipientRole || 'Participant',
    '{{teamName}}': data.teamName || 'EcoCraft Innovators',
    '{{collegeName}}': data.collegeName || 'Maharaja Sayajirao University of Baroda',
    '{{registrationCode}}': data.registrationCode || 'CMP-2026-101',
    '{{currentRound}}': data.currentRound || 'Round 2 (Performance)',
    '{{grossEarnings}}': data.grossEarnings || '18,500',
    '{{netProfit}}': data.netProfit || '12,300',
    '{{avgScore}}': data.avgScore || '44.5 / 50',
    '{{issueDate}}': data.issueDate || new Date().toISOString().split('T')[0],
    '{{verificationHash}}': data.verificationHash || 'VER-ECOCRAFT-2026-99A1',
    '{{competitionName}}': 'Vadodara District level Entrepreneurship & Field Competition 2026',
    '{{organizationName}}': 'Vadodara District Entrepreneurship Committee'
  };

  Object.entries(defaultMap).forEach(([tag, val]) => {
    const regex = new RegExp(tag.replace(/[{()}]/g, '\\$&'), 'g');
    result = result.replace(regex, val);
  });

  return result;
}
