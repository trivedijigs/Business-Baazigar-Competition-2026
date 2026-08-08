import { useState, useEffect } from 'react';
import {
  Team,
  UserRole,
  VolunteerUser,
  JudgeUser,
  CoordinatorUser,
  SystemNotification,
  AuditLog,
  Certificate,
  EvaluationScore,
  FieldActivityRecord,
  RoundStatus,
  CustomTemplate,
  NodalOfficer
} from '../types';
import {
  INITIAL_TEAMS,
  INITIAL_VOLUNTEERS,
  INITIAL_JUDGES,
  INITIAL_COORDINATORS,
  INITIAL_NOTIFICATIONS,
  INITIAL_NODAL_OFFICERS
} from '../data/initialData';
import { DEFAULT_TEMPLATES } from './templateService';

const STORAGE_KEYS = {
  TEAMS: 'comp_erp_teams_v1',
  ROLE: 'comp_erp_current_role_v1',
  VOLUNTEERS: 'comp_erp_volunteers_v1',
  JUDGES: 'comp_erp_judges_v1',
  COORDINATORS: 'comp_erp_coordinators_v1',
  NOTIFICATIONS: 'comp_erp_notifications_v1',
  CERTIFICATES: 'comp_erp_certificates_v1',
  AUDIT_LOGS: 'comp_erp_audit_logs_v1',
  TEMPLATES: 'comp_erp_templates_v1',
  NODAL_OFFICERS: 'comp_erp_nodal_officers_v1'
};

export function useCompetitionStore() {
  // Current Role State
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ROLE);
    return (saved as UserRole) || 'public';
  });

  // Selected Team for Team Leader view
  const [activeTeamId, setActiveTeamId] = useState<string>('team-101');

  // Master Data State
  const [teams, setTeams] = useState<Team[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TEAMS);
    return saved ? JSON.parse(saved) : INITIAL_TEAMS;
  });

  const [volunteers, setVolunteers] = useState<VolunteerUser[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.VOLUNTEERS);
    return saved ? JSON.parse(saved) : INITIAL_VOLUNTEERS;
  });

  const [judges, setJudges] = useState<JudgeUser[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.JUDGES);
    return saved ? JSON.parse(saved) : INITIAL_JUDGES;
  });

  const [coordinators, setCoordinators] = useState<CoordinatorUser[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COORDINATORS);
    return saved ? JSON.parse(saved) : INITIAL_COORDINATORS;
  });

  const [notifications, setNotifications] = useState<SystemNotification[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [customTemplates, setCustomTemplates] = useState<CustomTemplate[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
    return saved ? JSON.parse(saved) : DEFAULT_TEMPLATES;
  });

  const [nodalOfficers, setNodalOfficers] = useState<NodalOfficer[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NODAL_OFFICERS);
    return saved ? JSON.parse(saved) : INITIAL_NODAL_OFFICERS;
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CERTIFICATES);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'CERT-1001',
        recipientName: 'Aarav Sharma',
        recipientRole: 'Participant',
        teamName: 'EcoCraft Innovators',
        collegeName: 'Maharaja Sayajirao University of Baroda',
        competitionYear: '2026',
        issueDate: '2026-08-07',
        qrVerificationHash: 'VER-ECOCRAFT-2026-99A1',
        title: 'Certificate of Excellence & Qualification'
      }
    ];
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'log-1',
        userName: 'System Admin',
        role: 'Super Admin',
        action: 'Round 2 Promotion',
        details: 'Promoted EcoCraft Innovators to Round 2 Performance Evaluation.',
        timestamp: '2026-08-06 18:05'
      }
    ];
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.VOLUNTEERS, JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.JUDGES, JSON.stringify(judges));
  }, [judges]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COORDINATORS, JSON.stringify(coordinators));
  }, [coordinators]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(customTemplates));
  }, [customTemplates]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NODAL_OFFICERS, JSON.stringify(nodalOfficers));
  }, [nodalOfficers]);

  // Register College Nodal Officer
  const registerNodalOfficer = (data: Omit<NodalOfficer, 'id' | 'registrationCode' | 'registeredAt' | 'status'>) => {
    const id = `nodal-${Date.now()}`;
    const code = `NODAL-VAD-2026-${100 + nodalOfficers.length + 1}`;
    const newOfficer: NodalOfficer = {
      ...data,
      id,
      registrationCode: code,
      registeredAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Approved'
    };

    setNodalOfficers(prev => [newOfficer, ...prev]);

    const notif: SystemNotification = {
      id: `notif-${Date.now()}`,
      type: 'Email',
      recipientRole: 'Nodal Officer',
      recipientName: newOfficer.name,
      title: 'College Nodal Officer Registration Approved',
      message: `Dear ${newOfficer.name}, you have been officially registered as Nodal Officer for ${newOfficer.college}. Nodal ID: ${code}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Sent'
    };
    setNotifications(prev => [notif, ...prev]);

    logAction('Nodal Officer Registration', `Registered Nodal Officer ${newOfficer.name} for ${newOfficer.college} (${code})`);
    return newOfficer;
  };

  // Log audit helper
  const logAction = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userName: currentRole.toUpperCase() + ' User',
      role: currentRole,
      action,
      details,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Custom Template CRUD Operations
  const saveCustomTemplate = (templateData: Omit<CustomTemplate, 'id' | 'lastModified'> & { id?: string }) => {
    const isEdit = !!templateData.id;
    const templateId = templateData.id || `tpl-custom-${Date.now()}`;
    const fullTemplate: CustomTemplate = {
      ...templateData,
      id: templateId,
      lastModified: new Date().toISOString().split('T')[0]
    };

    setCustomTemplates(prev => {
      const exists = prev.some(t => t.id === templateId);
      if (exists) {
        return prev.map(t => t.id === templateId ? fullTemplate : t);
      }
      return [fullTemplate, ...prev];
    });

    logAction(
      isEdit ? 'Template Updated' : 'Template Created',
      `${isEdit ? 'Updated' : 'Created'} ${fullTemplate.type.toUpperCase()} template: "${fullTemplate.name}"`
    );
    return fullTemplate;
  };

  const deleteCustomTemplate = (templateId: string) => {
    setCustomTemplates(prev => prev.filter(t => t.id !== templateId));
    logAction('Template Deleted', `Deleted custom template ID: ${templateId}`);
  };

  // Add new team registration
  const registerTeam = (newTeamData: Omit<Team, 'id' | 'registrationCode' | 'scores' | 'avgScore' | 'totalGrossEarnings' | 'totalExpenses' | 'netProfit' | 'fieldActivities' | 'currentRound' | 'promotedToNextRound'>) => {
    const newId = `team-${100 + teams.length + 1}`;
    const code = `CMP-2026-VAD-${100 + teams.length + 1}`;
    
    const newTeam: Team = {
      ...newTeamData,
      id: newId,
      registrationCode: code,
      scores: [],
      avgScore: 0,
      totalGrossEarnings: 0,
      totalExpenses: 0,
      netProfit: 0,
      currentRound: 'Round 1 (Screening)',
      promotedToNextRound: false,
      fieldActivities: []
    };

    setTeams(prev => [newTeam, ...prev]);
    setActiveTeamId(newId);

    // Auto notification
    const newNotif: SystemNotification = {
      id: `notif-${Date.now()}`,
      type: 'Email',
      recipientRole: 'Team Leader',
      recipientName: newTeam.leaderName,
      title: 'Registration Successful & Registration ID Generated',
      message: `Your team ${newTeam.name} has been successfully registered with Registration Code ${code}. Your QR ID card is ready.`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Sent'
    };
    setNotifications(prev => [newNotif, ...prev]);

    logAction('Team Registration', `Registered new team ${newTeam.name} (${code})`);
    return newTeam;
  };

  // Submit Judge Evaluation (50-point score system)
  const submitJudgeEvaluation = (teamId: string, scoreData: Omit<EvaluationScore, 'evaluatedAt' | 'totalScore'>) => {
    const totalScore = parseFloat(
      (
        scoreData.teamCoordination +
        scoreData.teamEngagement +
        scoreData.customerRating +
        scoreData.grossMargin +
        scoreData.netProfit +
        scoreData.businessJustification +
        scoreData.selfEvaluation
      ).toFixed(1)
    );

    const fullScoreObj: EvaluationScore = {
      ...scoreData,
      totalScore,
      evaluatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setTeams(prev => prev.map(t => {
      if (t.id === teamId) {
        const updatedScores = [...t.scores.filter(s => s.judgeId !== scoreData.judgeId), fullScoreObj];
        const newAvg = parseFloat((updatedScores.reduce((acc, s) => acc + s.totalScore, 0) / updatedScores.length).toFixed(1));
        return {
          ...t,
          scores: updatedScores,
          avgScore: newAvg
        };
      }
      return t;
    }));

    logAction('Judge Score Entry', `Judge ${scoreData.judgeName} scored team ${teamId}: ${totalScore}/50 pts`);
  };

  // Add Field Activity & Financial Ledger Record (Volunteer/Auditor)
  const addFieldActivity = (activity: Omit<FieldActivityRecord, 'id'>) => {
    const newRecord: FieldActivityRecord = {
      ...activity,
      id: `fa-${Date.now()}`
    };

    setTeams(prev => prev.map(t => {
      if (t.id === activity.teamId) {
        const updatedActivities = [newRecord, ...t.fieldActivities];
        const gross = updatedActivities.reduce((sum, a) => sum + a.grossEarnings, 0);
        const exp = updatedActivities.reduce((sum, a) => sum + a.expenses, 0);
        const profit = gross - exp;

        return {
          ...t,
          fieldActivities: updatedActivities,
          totalGrossEarnings: gross,
          totalExpenses: exp,
          netProfit: profit
        };
      }
      return t;
    }));

    logAction('Field Activity Submission', `Recorded gross ₹${activity.grossEarnings}, expense ₹${activity.expenses} for team ${activity.teamId}`);
  };

  // Promote team to next competition round
  const promoteTeamRound = (teamId: string, targetRound: RoundStatus) => {
    setTeams(prev => prev.map(t => {
      if (t.id === teamId) {
        return {
          ...t,
          currentRound: targetRound,
          promotedToNextRound: true
        };
      }
      return t;
    }));

    const team = teams.find(t => t.id === teamId);
    if (team) {
      const notif: SystemNotification = {
        id: `notif-${Date.now()}`,
        type: 'WhatsApp',
        recipientRole: 'Team Leader',
        recipientName: team.leaderName,
        title: `Promoted to ${targetRound}!`,
        message: `Congratulations! ${team.name} has officially been promoted to ${targetRound}. Check your dashboard for next steps.`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'Sent'
      };
      setNotifications(prev => [notif, ...prev]);
    }

    logAction('Round Promotion', `Promoted team ${teamId} to ${targetRound}`);
  };

  // Assign Volunteer to Team
  const assignVolunteerToTeam = (volunteerId: string, teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    const vol = volunteers.find(v => v.id === volunteerId);

    if (vol && team) {
      setVolunteers(prev => prev.map(v => v.id === volunteerId ? { ...v, assignedTeamId: team.id, assignedTeamName: team.name } : v));
      setTeams(prev => prev.map(t => t.id === teamId ? { ...t, volunteerAssigned: `${vol.name} (${vol.phone})` } : t));
      logAction('Volunteer Assignment', `Assigned volunteer ${vol.name} to team ${team.name}`);
    }
  };

  // Generate Certificate with Anti-Tamper QR Hash
  const generateCertificate = (recipientName: string, recipientRole: Certificate['recipientRole'], teamName?: string, collegeName?: string) => {
    const certId = `CERT-${Math.floor(100000 + Math.random() * 900000)}`;
    const qrHash = `VER-${(recipientName + recipientRole).replace(/\s+/g, '').toUpperCase()}-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newCert: Certificate = {
      id: certId,
      recipientName,
      recipientRole,
      teamName,
      collegeName,
      competitionYear: '2026',
      issueDate: new Date().toISOString().split('T')[0],
      qrVerificationHash: qrHash,
      title: recipientRole === 'Winner' ? 'Grand Champion Certificate of Excellence' : `Official ${recipientRole} Certificate`
    };

    setCertificates(prev => [newCert, ...prev]);
    logAction('Certificate Generation', `Generated ${recipientRole} certificate for ${recipientName} (${certId})`);
    return newCert;
  };

  // Reset to factory mock data
  const resetData = () => {
    localStorage.clear();
    setTeams(INITIAL_TEAMS);
    setVolunteers(INITIAL_VOLUNTEERS);
    setJudges(INITIAL_JUDGES);
    setCoordinators(INITIAL_COORDINATORS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setNodalOfficers(INITIAL_NODAL_OFFICERS);
    setCurrentRole('public');
    setActiveTeamId('team-101');
    logAction('System Reset', 'Reset ERP application state to initial seed defaults.');
  };

  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];

  return {
    currentRole,
    setCurrentRole,
    activeTeamId,
    setActiveTeamId,
    activeTeam,
    teams,
    volunteers,
    judges,
    coordinators,
    notifications,
    certificates,
    auditLogs,
    customTemplates,
    nodalOfficers,
    registerTeam,
    registerNodalOfficer,
    submitJudgeEvaluation,
    addFieldActivity,
    promoteTeamRound,
    assignVolunteerToTeam,
    generateCertificate,
    saveCustomTemplate,
    deleteCustomTemplate,
    logAction,
    resetData
  };
}

