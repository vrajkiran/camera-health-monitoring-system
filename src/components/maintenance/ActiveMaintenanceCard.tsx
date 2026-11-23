import React from 'react';
import { MaintenanceSession } from '../../types/maintenance';

interface ActiveMaintenanceCardProps {
  session: MaintenanceSession;
  remainingText: string;
  onComplete: (session: MaintenanceSession) => void;
}

export const ActiveMaintenanceCard: React.FC<ActiveMaintenanceCardProps> = ({
  session,
  remainingText,
  onComplete,
}) => {
  const isSwitch = session.asset_type === 'SWITCH';
  const endTimeStr = session.expected_end_time
    ? new Date(session.expected_end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : 'Open';

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Device Info (Left) */}
      <div className="flex items-center gap-3.5 min-w-[240px]">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
            isSwitch
              ? 'bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400'
              : 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">
            {isSwitch ? 'router' : 'videocam'}
          </span>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">
            {session.asset_name}
          </h3>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            IP: {session.ip_address || '10.14.8.44'}
          </p>
        </div>
      </div>

      {/* Scope, Tech, and Countdown (Center) */}
      <div className="flex-1 space-y-1.5 text-xs border-y md:border-y-0 md:border-x border-slate-100 dark:border-slate-800/80 py-2.5 md:py-0 md:px-5">
        <div className="flex items-center gap-2">
          <span className="text-slate-800 dark:text-slate-200 font-medium">
            {session.maintenance_reason}
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500 dark:text-slate-400">
            Tech: <strong>{session.technician_name}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60">
            <span className="material-symbols-outlined text-[14px]">timer</span>
            <span>Ends: {endTimeStr} ({remainingText})</span>
          </span>
        </div>
      </div>

      {/* Action Button (Right) */}
      <div className="shrink-0 flex items-center">
        <button
          type="button"
          onClick={() => onComplete(session)}
          className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-sm transition-all"
        >
          <span className="material-symbols-outlined text-[16px]">check_circle</span>
          <span>End Maintenance & Restore</span>
        </button>
      </div>
    </div>
  );
};
