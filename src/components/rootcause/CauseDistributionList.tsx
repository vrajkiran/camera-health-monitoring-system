import React from 'react';
import { CauseBreakdownItem } from '../../types/rootCause';

interface CauseDistributionListProps {
  causes: CauseBreakdownItem[];
  containerRef?: React.RefObject<HTMLDivElement | null>;
}

export const CauseDistributionList: React.FC<CauseDistributionListProps> = ({
  causes,
  containerRef,
}) => {
  return (
    <div
      ref={containerRef}
      className="p-6 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[20px]">
              leaderboard
            </span>
            Top Failure Root Causes
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Distribution breakdown across campus surveillance incidents
          </p>
        </div>

        <span className="text-[11px] font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
          Past 30 Days
        </span>
      </div>

      {/* Horizontal Proportional Bars */}
      <div className="space-y-4 pt-1">
        {causes.map((item) => (
          <div key={item.id} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {item.cause}
              </span>
              <span className="font-mono text-slate-500 dark:text-slate-400 font-medium">
                <strong>{item.percentage}%</strong> ({item.occurrences} incidents)
              </span>
            </div>

            {/* Bar */}
            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>

            <p className="text-[11px] text-slate-400">
              {item.annotation}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Insight Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <span className="material-symbols-outlined text-amber-500 text-[18px]">lightbulb</span>
        <span>
          <strong>Engineering Insight:</strong> 70% of stream losses originate at the power and cabling layers rather than camera sensor defects.
        </span>
      </div>
    </div>
  );
};
