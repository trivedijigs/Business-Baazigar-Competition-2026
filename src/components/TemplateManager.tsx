import React, { useState } from 'react';
import { 
  FileCode, 
  Mail, 
  Award, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Send, 
  Sparkles, 
  Check, 
  Copy, 
  Layout, 
  Palette, 
  Type, 
  QrCode,
  ShieldCheck,
  X
} from 'lucide-react';
import { CustomTemplate, TemplateType, Team } from '../types';
import { DYNAMIC_MERGE_TAGS, renderTemplateText } from '../services/templateService';
import { RIIBrandLogo } from './RIIBrandLogo';

interface TemplateManagerProps {
  templates: CustomTemplate[];
  onSaveTemplate: (template: Omit<CustomTemplate, 'id' | 'lastModified'> & { id?: string }) => void;
  onDeleteTemplate: (templateId: string) => void;
  sampleTeams: Team[];
  onSendTestNotification?: (title: string, message: string, recipientName: string) => void;
  onGenerateTestCertificate?: (recipientName: string, role: any, teamName?: string, collegeName?: string) => void;
}

export const TemplateManager: React.FC<TemplateManagerProps> = ({
  templates,
  onSaveTemplate,
  onDeleteTemplate,
  sampleTeams,
  onSendTestNotification,
  onGenerateTestCertificate
}) => {
  const [filterType, setFilterType] = useState<'all' | 'email' | 'certificate'>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<CustomTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [sampleTeamId, setSampleTeamId] = useState<string>(sampleTeams[0]?.id || 'team-101');
  const [copiedTag, setCopiedTag] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState<Omit<CustomTemplate, 'id' | 'lastModified'> & { id?: string }>({
    name: '',
    type: 'email',
    category: 'Registration',
    subject: '',
    body: '',
    styleOptions: {
      themeColor: 'indigo',
      borderStyle: 'modern-gradient',
      fontStyle: 'sans',
      headerLogo: true,
      badgeText: 'OFFICIAL CERTIFICATE',
      signatureTitle: 'Director, Vadodara District Committee'
    }
  });

  const activeSampleTeam = sampleTeams.find(t => t.id === sampleTeamId) || sampleTeams[0];

  const filteredTemplates = templates.filter(t => {
    if (filterType === 'all') return true;
    return t.type === filterType;
  });

  const openCreateModal = (type: TemplateType = 'email') => {
    setFormData({
      name: `Custom ${type === 'email' ? 'Email' : 'Certificate'} Template #${templates.length + 1}`,
      type,
      category: type === 'email' ? 'Registration' : 'Participation Certificate',
      subject: type === 'email' ? 'Official Update: {{competitionName}}' : undefined,
      body: type === 'email' 
        ? `Dear {{recipientName}},\n\nThis is an official communication regarding team **{{teamName}}** from **{{collegeName}}**.` 
        : `This is to certify that **{{recipientName}}** of **{{teamName}}** ({{collegeName}}) has demonstrated excellence in **{{competitionName}}**.`,
      styleOptions: {
        themeColor: 'indigo',
        borderStyle: 'classic-gold',
        fontStyle: 'sans',
        headerLogo: true,
        badgeText: 'OFFICIAL CERTIFICATE',
        signatureTitle: 'Vadodara District Steering Committee'
      }
    });
    setSelectedTemplate(null);
    setIsEditing(true);
  };

  const openEditModal = (tpl: CustomTemplate) => {
    setFormData({
      id: tpl.id,
      name: tpl.name,
      type: tpl.type,
      category: tpl.category,
      subject: tpl.subject || '',
      body: tpl.body,
      styleOptions: tpl.styleOptions || {
        themeColor: 'indigo',
        borderStyle: 'classic-gold',
        fontStyle: 'sans',
        headerLogo: true,
        badgeText: 'OFFICIAL CERTIFICATE',
        signatureTitle: 'National Steering Committee, RII'
      }
    });
    setSelectedTemplate(tpl);
    setIsEditing(true);
  };

  const handleInsertTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      body: prev.body + ' ' + tag
    }));
    setCopiedTag(tag);
    setTimeout(() => setCopiedTag(null), 1500);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveTemplate(formData);
    setIsEditing(false);
  };

  // Sample dynamic merge data
  const sampleData: Record<string, string> = {
    recipientName: activeSampleTeam?.leaderName || 'Aarav Sharma',
    recipientRole: 'Participant',
    teamName: activeSampleTeam?.name || 'EcoCraft Innovators',
    collegeName: activeSampleTeam?.college || 'National Institute of Technology',
    registrationCode: activeSampleTeam?.registrationCode || 'CMP-2026-101',
    currentRound: activeSampleTeam?.currentRound || 'Round 2 (Performance)',
    grossEarnings: (activeSampleTeam?.totalGrossEarnings || 18500).toLocaleString(),
    netProfit: (activeSampleTeam?.netProfit || 12300).toLocaleString(),
    avgScore: `${activeSampleTeam?.avgScore || 44.5} / 50`,
    issueDate: new Date().toISOString().split('T')[0],
    verificationHash: `VER-${(activeSampleTeam?.name || 'ECOCRAFT').replace(/\s+/g, '').toUpperCase()}-2026-99A1`,
    competitionName: 'RII Business Bazigar 2026',
    organizationName: 'Rise India Initiative'
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-indigo-950 text-white border border-indigo-900 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold border border-pink-500/30">
            <FileCode className="w-3.5 h-3.5" />
            <span>Admin Control Center</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">Custom Template & Communications Manager</h2>
          <p className="text-xs text-indigo-200">
            Design dynamic Email & Certificate templates with personalized merge tags (`{`{{recipientName}}`}`, `{`{{netProfit}}`}`) and live preview.
          </p>
        </div>

        <div className="flex items-center space-x-2 self-start sm:self-center">
          <button
            onClick={() => openCreateModal('email')}
            className="px-4 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-95 text-white text-xs font-extrabold flex items-center space-x-1.5 shadow-lg shadow-pink-500/20"
          >
            <Mail className="w-4 h-4" />
            <span>+ New Email Template</span>
          </button>
          <button
            onClick={() => openCreateModal('certificate')}
            className="px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-95 text-slate-950 text-xs font-black flex items-center space-x-1.5 shadow-lg shadow-amber-500/20"
          >
            <Award className="w-4 h-4" />
            <span>+ New Certificate Template</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Sample Preview Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-full font-bold text-xs transition ${
              filterType === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            All Templates ({templates.length})
          </button>
          <button
            onClick={() => setFilterType('email')}
            className={`px-4 py-2 rounded-full font-bold text-xs flex items-center space-x-1.5 transition ${
              filterType === 'email' ? 'bg-indigo-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email Templates ({templates.filter(t => t.type === 'email').length})</span>
          </button>
          <button
            onClick={() => setFilterType('certificate')}
            className={`px-4 py-2 rounded-full font-bold text-xs flex items-center space-x-1.5 transition ${
              filterType === 'certificate' ? 'bg-indigo-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>Certificate Templates ({templates.filter(t => t.type === 'certificate').length})</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
          <span>Sample Data Team:</span>
          <select
            value={sampleTeamId}
            onChange={(e) => setSampleTeamId(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 font-semibold text-slate-800 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            {sampleTeams.map(t => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.leaderName} - {t.college})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Templates Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map(tpl => {
          const isEmail = tpl.type === 'email';
          return (
            <div
              key={tpl.id}
              className={`rounded-3xl bg-white border p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-xl ${
                isEmail ? 'border-slate-200 hover:border-indigo-300' : 'border-amber-200 hover:border-amber-400 bg-gradient-to-b from-amber-50/20 to-white'
              }`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-2">
                    <div className={`p-2 rounded-xl ${isEmail ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-800'}`}>
                      {isEmail ? <Mail className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                    </div>
                    <div>
                      <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full ${
                        isEmail ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-amber-100 text-amber-900 border border-amber-300'
                      }`}>
                        {tpl.type} • {tpl.category}
                      </span>
                      <h3 className="font-extrabold text-slate-900 text-base mt-1 line-clamp-1">{tpl.name}</h3>
                    </div>
                  </div>

                  {tpl.isDefault && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold border border-slate-200">
                      Default
                    </span>
                  )}
                </div>

                {isEmail && tpl.subject && (
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                    <span className="font-bold text-slate-900">Subject: </span>
                    <span className="font-mono text-[11px] text-indigo-900">{renderTemplateText(tpl.subject, sampleData)}</span>
                  </div>
                )}

                <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-xs text-slate-600 font-mono text-[11px] max-h-32 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                  {renderTemplateText(tpl.body, sampleData)}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-medium">Modified: {tpl.lastModified}</span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => openEditModal(tpl)}
                    className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition"
                    title="Edit & Live Preview"
                  >
                    <Edit className="w-4 h-4" />
                  </button>

                  {isEmail && onSendTestNotification && (
                    <button
                      onClick={() => {
                        const subj = renderTemplateText(tpl.subject || tpl.name, sampleData);
                        const msg = renderTemplateText(tpl.body, sampleData);
                        onSendTestNotification(subj, msg, sampleData.recipientName);
                        alert(`Test email sent to notification log for ${sampleData.recipientName}!`);
                      }}
                      className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition"
                      title="Dispatch Sample Email"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  )}

                  {!isEmail && onGenerateTestCertificate && (
                    <button
                      onClick={() => {
                        onGenerateTestCertificate(
                          sampleData.recipientName,
                          'Participant',
                          sampleData.teamName,
                          sampleData.collegeName
                        );
                        alert(`Custom certificate generated for ${sampleData.recipientName}!`);
                      }}
                      className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 transition"
                      title="Generate Sample Certificate"
                    >
                      <Award className="w-4 h-4" />
                    </button>
                  )}

                  {!tpl.isDefault && (
                    <button
                      onClick={() => {
                        if (confirm(`Delete template "${tpl.name}"?`)) {
                          onDeleteTemplate(tpl.id);
                        }
                      }}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                      title="Delete Template"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit / Create Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6 my-auto">
            
            {/* Modal Title */}
            <div className="flex justify-between items-center border-b border-slate-200 pb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2.5 rounded-2xl ${formData.type === 'email' ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-800'}`}>
                  {formData.type === 'email' ? <Mail className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                    {formData.id ? 'Edit Custom Template' : 'Create Custom Template'}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">Configure template variables and preview live output</p>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Editor Grid: Left Form Controls, Right Live Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Form Input Column */}
              <form onSubmit={handleSave} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Template Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-semibold text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="e.g. Welcome & Registration Confirmation"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as TemplateType }))}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="email">Email Notification</option>
                      <option value="certificate">Official Certificate</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as any }))}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="Registration">Registration</option>
                      <option value="Round Promotion">Round Promotion</option>
                      <option value="Field Report">Field Report</option>
                      <option value="Jury Evaluation">Jury Evaluation</option>
                      <option value="Winner Award">Winner Award</option>
                      <option value="Participation Certificate">Participation Certificate</option>
                      <option value="Volunteer Honor">Volunteer Honor</option>
                      <option value="Judge Gratitude">Judge Gratitude</option>
                    </select>
                  </div>
                </div>

                {formData.type === 'email' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Subject Line</label>
                    <input
                      type="text"
                      required
                      value={formData.subject || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-semibold text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="e.g. {{teamName}} - Registration Confirmed"
                    />
                  </div>
                )}

                {/* Dynamic Field Merge Tag Pills */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-extrabold text-slate-800">Click Tag to Insert into Template</label>
                    {copiedTag && <span className="text-[10px] font-bold text-emerald-600 animate-pulse">Inserted {copiedTag}!</span>}
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-200">
                    {DYNAMIC_MERGE_TAGS.map(item => (
                      <button
                        key={item.tag}
                        type="button"
                        onClick={() => handleInsertTag(item.tag)}
                        className="px-2 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-900 text-[10px] font-mono font-bold transition flex items-center space-x-1"
                        title={item.label}
                      >
                        <span>{item.tag}</span>
                        <Plus className="w-2.5 h-2.5 text-indigo-600" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Body Textarea */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Template Content Body</label>
                  <textarea
                    rows={6}
                    required
                    value={formData.body}
                    onChange={(e) => setFormData(prev => ({ ...prev, body: e.target.value }))}
                    className="w-full p-3 rounded-2xl border border-slate-300 font-mono text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed"
                    placeholder="Type template text with dynamic merge tags like {{recipientName}}, {{teamName}}, etc."
                  />
                </div>

                {/* Styling Options for Certificates */}
                {formData.type === 'certificate' && (
                  <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-3">
                    <h4 className="text-xs font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-amber-600" />
                      <span>Certificate Visual Style Controls</span>
                    </h4>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Theme Accent</label>
                        <select
                          value={formData.styleOptions?.themeColor || 'indigo'}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            styleOptions: { ...prev.styleOptions, themeColor: e.target.value as any }
                          }))}
                          className="w-full p-1.5 rounded-lg border border-slate-300 text-xs font-semibold"
                        >
                          <option value="amber">Gold / Amber</option>
                          <option value="indigo">Royal Indigo</option>
                          <option value="emerald">Emerald Green</option>
                          <option value="purple">Imperial Purple</option>
                          <option value="rose">Rose Red</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Border Style</label>
                        <select
                          value={formData.styleOptions?.borderStyle || 'classic-gold'}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            styleOptions: { ...prev.styleOptions, borderStyle: e.target.value as any }
                          }))}
                          className="w-full p-1.5 rounded-lg border border-slate-300 text-xs font-semibold"
                        >
                          <option value="classic-gold">Classic Gold Frame</option>
                          <option value="modern-gradient">Modern Gradient</option>
                          <option value="royal-seal">Royal Seal Border</option>
                          <option value="minimal-dark">Minimalist Dark</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Badge Text Banner</label>
                        <input
                          type="text"
                          value={formData.styleOptions?.badgeText || ''}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            styleOptions: { ...prev.styleOptions, badgeText: e.target.value }
                          }))}
                          className="w-full p-1.5 rounded-lg border border-slate-300 text-xs font-semibold"
                          placeholder="e.g. OFFICIAL CERTIFICATE"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Signatory Title</label>
                        <input
                          type="text"
                          value={formData.styleOptions?.signatureTitle || ''}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            styleOptions: { ...prev.styleOptions, signatureTitle: e.target.value }
                          }))}
                          className="w-full p-1.5 rounded-lg border border-slate-300 text-xs font-semibold"
                          placeholder="e.g. Director, RII"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-end space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black shadow-lg shadow-indigo-500/20"
                  >
                    Save Custom Template
                  </button>
                </div>
              </form>

              {/* Live Preview Column */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-slate-100 p-3 rounded-2xl">
                  <span className="text-xs font-extrabold text-slate-800 flex items-center space-x-1.5">
                    <Eye className="w-4 h-4 text-indigo-600" />
                    <span>Live Dynamic Preview</span>
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">
                    Previewing with: {sampleData.recipientName} ({sampleData.teamName})
                  </span>
                </div>

                {formData.type === 'email' ? (
                  /* Email Preview Card */
                  <div className="border border-slate-200 rounded-3xl p-6 bg-slate-900 text-slate-100 space-y-4 shadow-xl">
                    <div className="border-b border-slate-800 pb-3 flex justify-between items-center text-xs">
                      <span className="text-slate-400">To: {sampleData.recipientName} &lt;team-leader@domain.com&gt;</span>
                      <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px]">HTML Email</span>
                    </div>

                    <div className="text-sm font-extrabold text-amber-300 border-b border-slate-800 pb-2">
                      Subject: {renderTemplateText(formData.subject || '', sampleData)}
                    </div>

                    <div className="text-xs leading-relaxed text-slate-200 whitespace-pre-wrap font-sans space-y-2">
                      {renderTemplateText(formData.body, sampleData)}
                    </div>

                    <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
                      <span>Powered by Rise India Initiative ERP</span>
                      <span>Verified SSL Email Gateway</span>
                    </div>
                  </div>
                ) : (
                  /* Certificate Visual Preview Card */
                  <div className="border-4 border-amber-400 rounded-3xl p-6 bg-gradient-to-b from-amber-50 via-white to-amber-50/30 text-slate-900 space-y-4 shadow-2xl relative overflow-hidden">
                    
                    {/* Watermark Logo Background */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                      <RIIBrandLogo size="xl" />
                    </div>

                    <div className="relative z-10 space-y-4 text-center">
                      {/* Top Header Logo */}
                      <div className="flex justify-center">
                        <RIIBrandLogo size="md" variant="color" />
                      </div>

                      {formData.styleOptions?.badgeText && (
                        <span className="inline-block px-4 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] tracking-widest uppercase shadow-sm">
                          {formData.styleOptions.badgeText}
                        </span>
                      )}

                      <h3 className="font-black text-lg sm:text-xl tracking-tight text-slate-900 uppercase">
                        {formData.name}
                      </h3>

                      <div className="text-xs leading-relaxed font-serif text-slate-700 max-w-md mx-auto whitespace-pre-wrap">
                        {renderTemplateText(formData.body, sampleData)}
                      </div>

                      {/* Footer Certificate Verification Bar */}
                      <div className="pt-4 border-t border-amber-200/80 grid grid-cols-2 gap-4 text-[10px] text-slate-600 text-left">
                        <div>
                          <div className="font-bold text-slate-900">Signatory:</div>
                          <div>{formData.styleOptions?.signatureTitle || 'National Steering Committee'}</div>
                          <div className="font-mono text-[9px] text-slate-400 mt-1">Issue Date: {sampleData.issueDate}</div>
                        </div>

                        <div className="text-right">
                          <div className="font-bold text-emerald-800 flex items-center justify-end gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Anti-Tamper Hash</span>
                          </div>
                          <div className="font-mono text-[9px] text-indigo-900 font-bold">{sampleData.verificationHash}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
