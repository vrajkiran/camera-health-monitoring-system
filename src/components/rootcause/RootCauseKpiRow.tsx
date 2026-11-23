import React from 'react';
import { RootCauseSummary } from '../../types/rootCause';

interface RootCauseKpiRowProps {
  summary: RootCauseSummary;
}

export const RootCauseKpiRow: React.FC<RootCauseKpiRowProps> = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Accuracy Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            AI Model Accuracy
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">
              {summary.accuracy_pct}%
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
              High Precision
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Precision score over last 30 days
          </p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <span className="material-symbols-outlined text-[24px]">verified</span>
        </div>
      </div>

      {/* Validated Reviews Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Validated Reviews
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">
              {summary.validated_reviews}
            </span>
            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
              Ground-Truth
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Feedback submissions logged
          </p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
          <span className="material-symbols-outlined text-[24px]">rate_review</span>
        </div>
      </div>

      {/* Dominant Root Cause Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Dominant Root Cause
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-[160px]">
              {summary.dominant_cause}
            </span>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-bold">
              ({summary.dominant_pct}%)
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {summary.total_anomalies} anomalies mapped
          </p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
          <span className="material-symbols-outlined text-[24px]">troubleshoot</span>
        </div>
      </div>
    </div>
  );
};
