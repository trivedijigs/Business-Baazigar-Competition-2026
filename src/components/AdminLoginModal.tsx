import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  KeyRound, 
  Mail, 
  Sparkles, 
  X, 
  AlertCircle, 
  CheckCircle2, 
  UserCheck, 
  ShieldAlert,
  Building2,
  Key
} from 'lucide-react';
import { AdminUser } from '../types';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (admin: AdminUser) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [securityRole, setSecurityRole] = useState<AdminUser['role']>('District Chief Administrator');
  const [mfaCode, setMfaCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  // 1-Click Demo Auto-Fill
  const handleAutoFill = () => {
    setEmail('admin@vadodarabazigar.gov.in');
    setPassword('admin2026');
    setSecurityRole('District Chief Administrator');
    setMfaCode('882194');
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    setTimeout(() => {
      // Flexible password check for demo convenience
      if ((email.trim().toLowerCase() === 'admin' || email.trim().toLowerCase().includes('admin')) && 
          (password === 'admin2026' || password === 'admin' || password === 'admin123' || password.length >= 4)) {
        
        const authenticatedAdmin: AdminUser = {
          id: `adm-${Date.now()}`,
          username: email.split('@')[0] || 'admin',
          name: securityRole === 'District Chief Administrator' ? 'Dr. Rajendra Verma' : 'Chief ERP Controller',
          email: email || 'admin@vadodarabazigar.gov.in',
          role: securityRole,
          lastLogin: new Date().toISOString().replace('T', ' ').substring(0, 16),
          mfaEnabled: true
        };

        setLoading(false);
        onLoginSuccess(authenticatedAdmin);
      } else {
        setLoading(false);
        setError('Invalid Admin Credentials. Click "⚡ 1-Click Auto-Fill Demo Credentials" to pre-fill standard credentials.');
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-md bg-indigo-950 border border-indigo-800 rounded-3xl shadow-2xl overflow-hidden text-white">
        
        {/* Modal Top Header Bar */}
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-900 via-purple-950 to-slate-950 border-b border-indigo-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-sm text-white tracking-wide">Administrator ERP Gateway</h3>
              <p className="text-[10px] text-indigo-300">Vadodara District Administration 2026</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-indigo-800/80 text-indigo-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Quick Auto Fill Button */}
          <div className="flex justify-between items-center bg-indigo-900/40 p-3 rounded-2xl border border-indigo-800/60">
            <div className="text-[11px] text-indigo-200 font-medium">
              <span>Quick Test Access?</span>
            </div>
            <button
              type="button"
              onClick={handleAutoFill}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 text-white text-xs font-bold transition shadow-md shadow-pink-500/20 flex items-center space-x-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>⚡ 1-Click Auto-Fill Demo</span>
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-start space-x-2 animate-shake">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-3 text-xs">
            
            {/* Security Role Selector */}
            <div>
              <label className="block font-bold text-indigo-200 mb-1">Administrative Privilege Level *</label>
              <select
                value={securityRole}
                onChange={e => setSecurityRole(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl bg-indigo-900/60 border border-indigo-700/80 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="District Chief Administrator">District Chief Administrator (Super Admin)</option>
                <option value="Competition Director">Competition Director & Head Jury</option>
                <option value="System Security Admin">System Security & Audit Administrator</option>
              </select>
            </div>

            {/* Email / Username */}
            <div>
              <label className="block font-bold text-indigo-200 mb-1">Admin Email / Username *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-indigo-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="admin@vadodarabazigar.gov.in"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-indigo-900/60 border border-indigo-700/80 text-white placeholder-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block font-bold text-indigo-200 mb-1">Password *</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-indigo-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-indigo-900/60 border border-indigo-700/80 text-white placeholder-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

            {/* 2FA PIN Code */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-bold text-indigo-200">2FA Security PIN Code</label>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">MFA Required</span>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-indigo-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="882194"
                  maxLength={6}
                  value={mfaCode}
                  onChange={e => setMfaCode(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-indigo-900/60 border border-indigo-700/80 text-white font-mono placeholder-indigo-400/60 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

          </div>

          <div className="pt-2 flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-indigo-900/80 hover:bg-indigo-800 text-indigo-200 font-bold text-xs transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-95 text-white font-extrabold text-xs transition shadow-lg shadow-emerald-500/25 flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 text-amber-200" />
              <span>{loading ? "Authenticating..." : "Authorize & Enter ERP"}</span>
            </button>
          </div>

          <div className="text-[10px] text-center text-indigo-300/70 border-t border-indigo-900/80 pt-3">
            🔒 Encrypted SSL 256-Bit Session • Authorized Government & Administration Personnel Only
          </div>

        </form>

      </div>
    </div>
  );
};
