import React from 'react';

interface SimpleSegmentTabsProps {
  activeTab: 'INCIDENTS' | 'ALERTS';
  onTabChange: (tab: 'INCIDENTS' | 'ALERTS') => void;
  incidentsCount: number;
  alertsCount: number;
  severityFilter: 'ALL' | 'CRITICAL' | 'WARNING';
  onSeverityFilterChange: (sev: 'ALL' | 'CRITICAL' | 'WARNING') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const SimpleSegmentTabs: React.FC<SimpleSegmentTabsProps> = ({
  activeTab,
  onTabChange,
  incidentsCount,
  alertsCount,
  severityFilter,
  onSeverityFilterChange,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-[#11192b] p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Segment Pill Switcher */}
      <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-900 rounded-xl w-full sm:w-auto">
        <button
          type="button"
          onClick={() => onTabChange('INCIDENTS')}
          className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'INCIDENTS'
              ? 'bg-white dark:bg-[#11192b] text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">report</span>
          <span>Incidents ({incidentsCount})</span>
        </button>
        <button
          type="button"
          onClick={() => onTabChange('ALERTS')}
          className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'ALERTS'
              ? 'bg-white dark:bg-[#11192b] text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">notifications</span>
          <span>Alerts Log ({alertsCount})</span>
        </button>
      </div>

      {/* Severity Filter (ISSUE-27) & Search */}
      <div className="flex items-center gap-2 w-full sm:w-auto">
        {activeTab === 'INCIDENTS' && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onSeverityFilterChange('ALL')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                severityFilter === 'ALL'
                  ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => onSeverityFilterChange('CRITICAL')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                severityFilter === 'CRITICAL'
                  ? 'bg-rose-600 text-white'
                  : 'text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30'
              }`}
            >
              Critical
            </button>
            <button
              type="button"
              onClick={() => onSeverityFilterChange('WARNING')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                severityFilter === 'WARNING'
                  ? 'bg-amber-600 text-white'
                  : 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30'
              }`}
            >
              Warning
            </button>
          </div>
        )}

        {/* Search input */}
        <div className="relative flex-1 sm:w-60">
          <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-[16px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter camera or reason..."
            className="w-full pl-8 pr-7 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <span className="material-symbols-outlined text-[14px]">close</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
