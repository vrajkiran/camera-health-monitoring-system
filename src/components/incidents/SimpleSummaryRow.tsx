import React from 'react';
import { IncidentSummaryStats } from '../../types/incident';

interface SimpleSummaryRowProps {
  stats: IncidentSummaryStats;
  onToggleSound: () => void;
  onSelectTab: (tab: 'INCIDENTS' | 'ALERTS') => void;
}

export const SimpleSummaryRow: React.FC<SimpleSummaryRowProps> = ({
  stats,
  onToggleSound,
  onSelectTab,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Open Incidents Card */}
      <button
        type="button"
        onClick={() => onSelectTab('INCIDENTS')}
        className="p-5 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all text-left flex items-center justify-between group"
      >
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Open Incidents
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">
              {stats.open_incidents}
            </span>
            <span className="text-xs text-rose-600 dark:text-rose-400 font-semibold">
              ({stats.critical_incidents} Critical)
            </span>
          </div>
        </div>
        <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center group-hover:scale-105 transition-transform">
          <span className="material-symbols-outlined text-[24px]">crisis_alert</span>
        </div>
      </button>

      {/* Unread Alerts Card */}
      <button
        type="button"
        onClick={() => onSelectTab('ALERTS')}
        className="p-5 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all text-left flex items-center justify-between group"
      >
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Unread Alerts
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">
              {stats.unread_alerts}
            </span>
            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
              Notifications
            </span>
          </div>
        </div>
        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
          <span className="material-symbols-outlined text-[24px]">notifications_active</span>
        </div>
      </button>

      {/* Alert Sound Toggle Card (ISSUE-37) */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Alert Sound Chime
          </span>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {stats.sound_enabled ? 'Audible Chimes: Active' : 'Audible Chimes: Muted'}
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleSound}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
            stats.sound_enabled
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700'
          }`}
          title={stats.sound_enabled ? 'Mute alert audio' : 'Enable alert audio'}
        >
          <span className="material-symbols-outlined text-[18px]">
            {stats.sound_enabled ? 'volume_up' : 'volume_off'}
          </span>
          <span>{stats.sound_enabled ? 'Active' : 'Muted'}</span>
        </button>
      </div>
    </div>
  );
};
