import React from 'react';
import { X, Printer, ShieldCheck, Download, Award, Sparkles } from 'lucide-react';
import { Certificate } from '../types';
import { QRCodeDisplay } from './QRCodeDisplay';

interface CertificateGeneratorModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateGeneratorModal: React.FC<CertificateGeneratorModalProps> = ({
  certificate,
  onClose
}) => {
  if (!certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white text-slate-900 rounded-3xl max-w-3xl w-full p-8 shadow-2xl border-4 border-amber-500/40 relative space-y-6 print:m-0 print:p-8 print:border-2 print:shadow-none">
        
        {/* Close button (hidden in print) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 print:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Frame & Header */}
        <div className="text-center space-y-3 pt-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 font-bold text-xs uppercase tracking-widest">
            <Award className="w-4 h-4 text-amber-600" />
            <span>Vadodara District level Entrepreneurship & Field Competition 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-slate-900">
            {certificate.title}
          </h1>
          <p className="text-xs text-slate-500 font-sans tracking-wide uppercase">
            Official Anti-Tamper Verified Document • Academic Year {certificate.competitionYear}
          </p>
        </div>

        {/* Body Text */}
        <div className="text-center space-y-4 py-4 border-y-2 border-dashed border-amber-200">
          <p className="text-xs text-slate-500 uppercase tracking-widest">This Certificate is Proudly Awarded To</p>
          
          <div className="text-3xl font-serif font-black text-indigo-950 underline decoration-amber-400 decoration-2 underline-offset-8">
            {certificate.recipientName}
          </div>

          <p className="text-xs sm:text-sm text-slate-700 max-w-xl mx-auto leading-relaxed">
            For outstanding business model execution, exemplary field performance, and distinction as an official <span className="font-bold text-slate-900">{certificate.recipientRole}</span> representing <span className="font-bold text-slate-900">{certificate.teamName || 'Vadodara District Competition'}</span> ({certificate.collegeName || 'Vadodara Institute'}).
          </p>
        </div>

        {/* Certificate Footer: QR Code Verification + Signatures */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-2">
          
          {/* Anti-Tamper QR Badge */}
          <div className="flex items-center space-x-3 text-left">
            <QRCodeDisplay 
              value={`VERIFY:${certificate.qrVerificationHash}`} 
              size={100} 
              label="QR VERIFIED"
            />
            <div className="text-[11px] space-y-0.5">
              <div className="font-bold text-slate-900 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Anti-Tamper Hash</span>
              </div>
              <div className="font-mono text-indigo-700 text-[10px] font-bold">{certificate.qrVerificationHash}</div>
              <div className="text-slate-400 text-[10px]">Issued: {certificate.issueDate}</div>
            </div>
          </div>

          {/* Official Signatures */}
          <div className="flex space-x-8 text-center text-xs">
            <div className="space-y-1">
              <div className="font-serif font-bold text-slate-800 text-sm border-b border-slate-400 pb-1">Dr. V. Rao</div>
              <div className="text-[10px] text-slate-500">Jury Chairman</div>
            </div>
            <div className="space-y-1">
              <div className="font-serif font-bold text-slate-800 text-sm border-b border-slate-400 pb-1">Prof. R. Mishra</div>
              <div className="text-[10px] text-slate-500">Program Director</div>
            </div>
          </div>

        </div>

        {/* Action Controls (hidden in print) */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 print:hidden">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-indigo-600/20"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF Certificate</span>
          </button>
        </div>

      </div>
    </div>
  );
};
