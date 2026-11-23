import React from 'react';
import { MaintenanceSummary } from '../../types/maintenance';

interface SimpleMaintenanceHeaderProps {
  summary: MaintenanceSummary;
  onNewMaintenance: () => void;
}

export const SimpleMaintenanceHeader: React.FC<SimpleMaintenanceHeaderProps> = ({
  summary,
  onNewMaintenance,
}) => {
  return (
    <div className="space-y-4">
      {/* Top Header Title & Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span className="material-symbols-outlined text-amber-500 text-[28px]">
              build_circle
            </span>
            Maintenance Windows
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Devices temporarily quieted for repairs without triggering alarms.
          </p>
        </div>

        <button
          type="button"
          onClick={onNewMaintenance}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-sm transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          <span>+ New Maintenance</span>
        </button>
      </div>

      {/* Clean Status Pills Bar */}
      <div className="flex items-center gap-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-800 dark:text-amber-300">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>{summary.active_count} Active Now</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs font-semibold text-blue-800 dark:text-blue-300">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          <span>{summary.scheduled_count} Upcoming</span>
        </div>

        <div className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium ml-auto">
          <span className="material-symbols-outlined text-[16px] text-emerald-500">task_alt</span>
          <span>{summary.completed_this_month} restored this month</span>
        </div>
      </div>
    </div>
  );
};
