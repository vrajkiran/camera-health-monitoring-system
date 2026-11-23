import React from 'react';
import { MaintenanceSession } from '../../types/maintenance';

interface UpcomingMaintenanceCardProps {
  session: MaintenanceSession;
  onCancel: (id: number) => void;
}

export const UpcomingMaintenanceCard: React.FC<UpcomingMaintenanceCardProps> = ({
  session,
  onCancel,
}) => {
  return (
    <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-[20px] text-blue-500">
          event
        </span>
        <div>
          <span className="font-bold text-slate-900 dark:text-white">
            {session.asset_name}
          </span>
          <span className="text-slate-400 mx-1.5">•</span>
          <span className="text-slate-600 dark:text-slate-400">
            {session.maintenance_reason}
          </span>
          <span className="text-slate-400 mx-1.5">•</span>
          <span className="text-slate-500 font-medium">
            Tech: {session.technician_name}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
        <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-medium text-[11px] border border-blue-200/50 dark:border-blue-800/50">
          Scheduled
        </span>
        <button
          type="button"
          onClick={() => onCancel(session.id)}
          className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 text-xs px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
