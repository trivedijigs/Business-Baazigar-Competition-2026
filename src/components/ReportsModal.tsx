import React from 'react';
import { X, FileSpreadsheet, Printer, Download, Trophy, TrendingUp, DollarSign } from 'lucide-react';
import { Team } from '../types';

interface ReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  teams: Team[];
}

export const ReportsModal: React.FC<ReportsModalProps> = ({
  isOpen,
  onClose,
  teams
}) => {
  if (!isOpen) return null;

  // Export CSV Helper
  const handleExportCSV = () => {
    const headers = ["Registration Code", "Team Name", "College", "Category", "Round", "Gross Earnings (INR)", "Expenses (INR)", "Net Profit (INR)", "50-Pt Avg Score"];
    const rows = teams.map(t => [
      t.registrationCode,
      `"${t.name}"`,
      `"${t.college}"`,
      `"${t.category}"`,
      `"${t.currentRound}"`,
      t.totalGrossEarnings,
      t.totalExpenses,
      t.netProfit,
      t.avgScore
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Competition_ERP_Master_Report_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 text-white rounded-3xl max-w-4xl w-full p-8 shadow-2xl border border-slate-800 relative space-y-6 max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Master Competition Reports & Leaderboards</h2>
            <p className="text-xs text-slate-400">Export audited financial reports, 50-point score summaries, and college standings.</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex space-x-3">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Master Excel / CSV</span>
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center space-x-2 border border-slate-700"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report View</span>
          </button>
        </div>

        {/* Master Table Preview */}
        <div className="overflow-x-auto border border-slate-800 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                <th className="py-2.5 px-3">Code</th>
                <th className="py-2.5 px-3">Team Name</th>
                <th className="py-2.5 px-3">College</th>
                <th className="py-2.5 px-3">Gross Sales</th>
                <th className="py-2.5 px-3">Net Profit</th>
                <th className="py-2.5 px-3 text-right">Avg Score (/50)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {teams.map(t => (
                <tr key={t.id} className="hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-mono font-bold text-amber-400">{t.registrationCode}</td>
                  <td className="py-3 px-3 font-bold text-white">{t.name}</td>
                  <td className="py-3 px-3 text-slate-400">{t.college}</td>
                  <td className="py-3 px-3 font-semibold text-emerald-400">₹{t.totalGrossEarnings.toLocaleString()}</td>
                  <td className="py-3 px-3 font-bold text-indigo-400">₹{t.netProfit.toLocaleString()}</td>
                  <td className="py-3 px-3 text-right font-black text-amber-400">{t.avgScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
