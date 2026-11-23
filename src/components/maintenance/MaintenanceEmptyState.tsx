import React from 'react';

export const MaintenanceEmptyState: React.FC = () => {
  return (
    <div className="p-8 text-center bg-white dark:bg-[#11192b] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
        <span className="material-symbols-outlined text-[28px]">verified</span>
      </div>
      <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
        Zero Active Maintenance Windows
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
        All campus CCTV cameras and network switches are currently under full active health monitoring.
      </p>
    </div>
  );
};
