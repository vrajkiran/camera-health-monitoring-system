import React from 'react';
import { ReportFormat, ReportPeriod } from '../../types/report';

interface ReportGeneratorCardProps {
  selectedPeriod: ReportPeriod;
  onSelectPeriod: (period: ReportPeriod) => void;
  selectedFormat: ReportFormat;
  onSelectFormat: (format: ReportFormat) => void;
  sendEmail: boolean;
  onToggleEmail: (val: boolean) => void;
  generating: boolean;
  onGenerate: () => void;
}

export const ReportGeneratorCard: React.FC<ReportGeneratorCardProps> = ({
  selectedPeriod,
  onSelectPeriod,
  selectedFormat,
  onSelectFormat,
  sendEmail,
  onToggleEmail,
  generating,
  onGenerate,
}) => {
  const periods = [
    {
      id: 'daily' as ReportPeriod,
      title: 'Daily Health Digest',
      icon: 'calendar_today',
      desc: 'Last 24 hours. Offline cameras, critical alerts, and active maintenance.',
    },
    {
      id: 'weekly' as ReportPeriod,
      title: 'Weekly Summary',
      icon: 'insights',
      desc: 'Last 7 days. Network uptime %, MTTR trends, and switch latency logs.',
    },
    {
      id: 'monthly' as ReportPeriod,
      title: 'Monthly SLA Report',
      icon: 'workspace_premium',
      desc: 'Last 30 days. Formal executive SLA audit & AI root cause distribution.',
    },
  ];

  return (
    <div className="bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">output</span>
          Generate New Report
        </h2>
        <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Step 1 of 2
        </span>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
        Select a reporting window and format to immediately export surveillance telemetry.
      </p>

      {/* Period Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
        {periods.map((p) => {
          const isSelected = selectedPeriod === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPeriod(p.id)}
              className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    {p.title}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
                    }`}
                  >
                    {p.icon}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {p.desc}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center gap-1.5 text-[11px] font-semibold">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isSelected ? 'bg-blue-600 dark:bg-blue-400' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                ></span>
                <span className={isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-slate-500'}>
                  {isSelected ? 'Selected' : 'Select'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Format & Dispatch Options */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Export Format:
          </span>
          <div className="flex items-center gap-1.5 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => onSelectFormat('csv')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                selectedFormat === 'csv'
                  ? 'bg-white dark:bg-[#11192b] text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              CSV Spreadsheet
            </button>
            <button
              type="button"
              onClick={() => onSelectFormat('pdf')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                selectedFormat === 'pdf'
                  ? 'bg-white dark:bg-[#11192b] text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Executive PDF / HTML
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300 select-none">
          <input
            type="checkbox"
            checked={sendEmail}
            onChange={(e) => onToggleEmail(e.target.checked)}
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 cursor-pointer"
          />
          <span>Email copy to security administrator</span>
        </label>
      </div>

      {/* Main Action Button */}
      <button
        type="button"
        disabled={generating}
        onClick={onGenerate}
        className={`w-full py-3 px-5 rounded-xl text-sm font-bold text-white shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer ${
          generating
            ? 'bg-blue-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20 hover:shadow-blue-500/30'
        }`}
      >
        {generating ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            <span>Generating &amp; Processing Report...</span>
          </>
        ) : (
          <>
            <span className="material-symbols-outlined text-[18px]">
              {selectedFormat === 'csv' ? 'download' : 'description'}
            </span>
            <span>
              Generate &amp; {selectedFormat === 'csv' ? 'Download' : 'Publish'} {selectedPeriod.toUpperCase()} Report
            </span>
          </>
        )}
      </button>
    </div>
  );
};
