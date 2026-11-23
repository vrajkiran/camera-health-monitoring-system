import React from 'react';

interface IncidentEmptyStateProps {
  searchQuery?: string;
  onReset?: () => void;
}

export const IncidentEmptyState: React.FC<IncidentEmptyStateProps> = ({
  searchQuery,
  onReset,
}) => {
  return (
    <div className="p-12 text-center bg-white dark:bg-[#11192b] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center">
      <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-[32px]">verified</span>
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
        {searchQuery ? 'No Matching Incidents Found' : 'All Surveillance Feeds Healthy'}
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-5">
        {searchQuery ? (
          <>
            No incidents matched your search filter for{' '}
            <strong className="text-slate-700 dark:text-slate-300">"{searchQuery}"</strong>.
          </>
        ) : (
          'There are currently zero open camera failures or network switch faults across the campus.'
        )}
      </p>
      {searchQuery && onReset && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">refresh</span>
          <span>Clear Search Filter</span>
        </button>
      )}
    </div>
  );
};
