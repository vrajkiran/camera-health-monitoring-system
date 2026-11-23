import React from 'react';

interface RootCauseHeaderProps {
  onExportPng: () => void;
  onRecalibrate: () => void;
  isRecalibrating: boolean;
}

export const RootCauseHeader: React.FC<RootCauseHeaderProps> = ({
  onExportPng,
  onRecalibrate,
  isRecalibrating,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            Surveillance Telemetry
          </span>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Machine Intelligence
          </span>
          <span className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/50">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Model v4.2
          </span>
        </div>

        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[28px]">
            psychology
          </span>
          Root Cause & AI Diagnostics
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Machine learning failure categorization and technician supervised ground-truth feedback.
        </p>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto">
        <button
          type="button"
          onClick={onExportPng}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#11192b] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 shadow-sm transition-all"
          title="Export failure distribution chart as PNG image"
        >
          <span className="material-symbols-outlined text-[16px] text-blue-600 dark:text-blue-400">
            download
          </span>
          <span>Export Chart (PNG)</span>
        </button>

        <button
          type="button"
          onClick={onRecalibrate}
          disabled={isRecalibrating}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-sm transition-all"
        >
          <span className={`material-symbols-outlined text-[16px] ${isRecalibrating ? 'animate-spin' : ''}`}>
            auto_fix_high
          </span>
          <span>{isRecalibrating ? 'Recalibrating...' : 'Recalibrate AI'}</span>
        </button>
      </div>
    </div>
  );
};
