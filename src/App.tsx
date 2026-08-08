import React, { useState } from 'react';
import { useCompetitionStore } from './services/store';
import { Header } from './components/Header';
import { PublicWebsite } from './components/PublicWebsite';
import { RegistrationPortal } from './components/RegistrationPortal';
import { TeamDashboard } from './components/TeamDashboard';
import { VolunteerDashboard } from './components/VolunteerDashboard';
import { JudgeDashboard } from './components/JudgeDashboard';
import { AuditorDashboard } from './components/AuditorDashboard';
import { CoordinatorDashboard } from './components/CoordinatorDashboard';
import { AdminPanel } from './components/AdminPanel';
import { CertificateGeneratorModal } from './components/CertificateGeneratorModal';
import { ReportsModal } from './components/ReportsModal';
import { AIChatbotDrawer } from './components/AIChatbotDrawer';
import { AdminLoginModal } from './components/AdminLoginModal';
import { Certificate, AdminUser } from './types';

export default function App() {
  const {
    currentRole,
    setCurrentRole,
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
  } = useCompetitionStore();

  const [registering, setRegistering] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);
  const [reportsOpen, setReportsOpen] = useState(false);
  const [aiChatbotOpen, setAiChatbotOpen] = useState(false);
  
  // Admin Login Administration State
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [authenticatedAdmin, setAuthenticatedAdmin] = useState<AdminUser | null>({
    id: 'adm-001',
    username: 'admin',
    name: 'Dr. Rajendra Verma',
    email: 'admin@vadodarabazigar.gov.in',
    role: 'District Chief Administrator',
    lastLogin: 'Today 10:11',
    mfaEnabled: true
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-500 selection:text-white pb-16">
      
      {/* Top Header & Role Switcher */}
      <Header 
        currentRole={currentRole}
        onSelectRole={(role) => {
          if (role === 'admin' && !authenticatedAdmin) {
            setAdminLoginOpen(true);
          } else {
            setCurrentRole(role);
            setRegistering(false);
          }
        }}
        onOpenAIChatbot={() => setAiChatbotOpen(true)}
        onOpenReports={() => setReportsOpen(true)}
        onResetData={resetData}
        unreadNotifsCount={notifications.length}
        authenticatedAdmin={authenticatedAdmin}
        onOpenAdminLogin={() => setAdminLoginOpen(true)}
        onLogoutAdmin={() => {
          setAuthenticatedAdmin(null);
          setCurrentRole('public');
          logAction('Admin Logout', 'Logged out of administrator session');
        }}
      />

      {/* Main ERP Canvas Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {registering ? (
          <RegistrationPortal 
            onRegisterSuccess={(newTeamData) => {
              const team = registerTeam(newTeamData);
              return team;
            }}
            onRegisterNodalOfficer={(nodalData) => {
              return registerNodalOfficer(nodalData);
            }}
            nodalOfficers={nodalOfficers}
            onGoToDashboard={() => {
              setRegistering(false);
              setCurrentRole('team');
            }}
          />
        ) : (
          <>
            {currentRole === 'public' && (
              <PublicWebsite 
                onStartRegistration={() => setRegistering(true)}
                teams={teams}
              />
            )}

            {currentRole === 'team' && (
              <TeamDashboard 
                team={activeTeam}
                certificates={certificates}
                onOpenCertificateModal={(cert) => setActiveCertificate(cert)}
              />
            )}

            {currentRole === 'volunteer' && (
              <VolunteerDashboard 
                volunteers={volunteers}
                teams={teams}
                onAddFieldActivity={addFieldActivity}
              />
            )}

            {currentRole === 'judge' && (
              <JudgeDashboard 
                judges={judges}
                teams={teams}
                onSubmitEvaluation={submitJudgeEvaluation}
              />
            )}

            {currentRole === 'auditor' && (
              <AuditorDashboard 
                teams={teams}
                logAction={logAction}
              />
            )}

            {currentRole === 'coordinator' && (
              <CoordinatorDashboard 
                coordinators={coordinators}
                volunteers={volunteers}
                judges={judges}
                teams={teams}
                onAssignVolunteer={assignVolunteerToTeam}
              />
            )}

            {currentRole === 'admin' && (
              <AdminPanel 
                teams={teams}
                volunteers={volunteers}
                judges={judges}
                nodalOfficers={nodalOfficers}
                auditLogs={auditLogs}
                customTemplates={customTemplates}
                authenticatedAdmin={authenticatedAdmin}
                onLogoutAdmin={() => {
                  setAuthenticatedAdmin(null);
                  setCurrentRole('public');
                  logAction('Admin Logout', 'Logged out of administrator session');
                }}
                onPromoteTeam={promoteTeamRound}
                onResetData={resetData}
                logAction={logAction}
                onSaveTemplate={saveCustomTemplate}
                onDeleteTemplate={deleteCustomTemplate}
                onSendTestNotification={(title, message, recipient) => {
                  logAction('Test Email Dispatched', `Sent email "${title}" to ${recipient}`);
                }}
                onGenerateTestCertificate={(recipientName, role, teamName, collegeName) => {
                  const newCert = generateCertificate(recipientName, role, teamName, collegeName);
                  setActiveCertificate(newCert);
                }}
              />
            )}
          </>
        )}

      </main>

      {/* Certificate Viewer Modal */}
      <CertificateGeneratorModal 
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />

      {/* Excel / PDF Reports Modal */}
      <ReportsModal 
        isOpen={reportsOpen}
        onClose={() => setReportsOpen(false)}
        teams={teams}
      />

      {/* AI Helpdesk Chatbot Drawer */}
      <AIChatbotDrawer 
        isOpen={aiChatbotOpen}
        onClose={() => setAiChatbotOpen(false)}
      />

      {/* Admin Login Gateway Modal */}
      <AdminLoginModal 
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onLoginSuccess={(admin) => {
          setAuthenticatedAdmin(admin);
          setAdminLoginOpen(false);
          setCurrentRole('admin');
          logAction('Admin Login Success', `Administrator ${admin.name} (${admin.role}) authenticated successfully`);
        }}
      />

    </div>
  );
}

