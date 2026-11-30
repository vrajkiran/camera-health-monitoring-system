import React from 'react';
import { DiagnosticReviewItem } from '../../types/rootCause';

interface DiagnosisValidationListProps {
  reviews: DiagnosticReviewItem[];
  onConfirm: (id: number) => void;
  onOpenDispute: (item: DiagnosticReviewItem) => void;
}

export const DiagnosisValidationList: React.FC<DiagnosisValidationListProps> = ({
  reviews,
  onConfirm,
  onOpenDispute,
}) => {
  const pendingCount = reviews.filter((r) => r.status === 'PENDING').length;

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center justify-between pb-1">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[20px]">
              rule
            </span>
            Operator Diagnosis Validation Loop
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Technician feedback tunes the ML classifier weights and eliminates false positives.
          </p>
        </div>

        {pendingCount > 0 && (
          <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 px-2.5 py-1 rounded-full">
            {pendingCount} Pending Review
          </span>
        )}
      </div>

      {/* Review List */}
      <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar pr-1">
        {reviews.map((item) => {
          const isPending = item.status === 'PENDING';
          const isVerified = item.status === 'VERIFIED';
          const isDisputed = item.status === 'DISPUTED';

          return (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-slate-50/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              {/* Camera & Diagnosis (Left) */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {item.camera_name}
                  </span>
                  {item.switch_info && (
                    <span className="text-[11px] text-slate-400 font-mono">
                      ({item.switch_info})
                    </span>
                  )}
                  <span className="text-slate-400">•</span>
                  <span className="text-[11px] text-slate-400">
                    {item.diagnosed_time}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">
                    Diagnosis: <strong>{item.diagnosis}</strong>
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/50 font-mono">
                    Confidence: {item.confidence}%
                  </span>
                </div>

                {isDisputed && item.actual_cause && (
                  <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                    Operator Correction: {item.actual_cause}
                  </p>
                )}
              </div>

              {/* Action Buttons / Status Badge (Right) */}
              <div className="shrink-0 flex items-center gap-2 self-end sm:self-auto">
                {isPending ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onConfirm(item.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition-colors"
                    >
                      <span>👍 Confirm</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenDispute(item)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <span>👎 Dispute</span>
                    </button>
                  </>
                ) : isVerified ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                    <span className="material-symbols-outlined text-[15px]">check_circle</span>
                    <span>Verified {item.verified_by ? `(${item.verified_by})` : ''}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                    <span className="material-symbols-outlined text-[15px]">edit_note</span>
                    <span>Disputed & Corrected</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
