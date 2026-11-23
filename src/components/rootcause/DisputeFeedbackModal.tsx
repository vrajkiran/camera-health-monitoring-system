import React, { useState } from 'react';
import { DiagnosticReviewItem } from '../../types/rootCause';

interface DisputeFeedbackModalProps {
  item: DiagnosticReviewItem | null;
  onClose: () => void;
  onSubmit: (actualCause: string, notes: string) => void;
}

export const DisputeFeedbackModal: React.FC<DisputeFeedbackModalProps> = ({
  item,
  onClose,
  onSubmit,
}) => {
  const [actualCause, setActualCause] = useState('Physical Cable Disconnect');
  const [notes, setNotes] = useState('');

  if (!item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(actualCause, notes.trim());
  };

  const causeOptions = [
    'Physical Cable Disconnect',
    'PoE Switch Port Failure',
    'RTSP Authentication / Password Mismatch',
    'Water Ingress / Lens Condensation',
    'Scheduled Power Outage',
    'Firmware Lockup / Re-boot Needed',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-md bg-white dark:bg-[#11192b] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Dispute & Log Actual Root Cause
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {item.camera_name} • Diagnosed as "{item.diagnosis}"
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">
              What was the actual root cause verified on-site?
            </label>
            <select
              value={actualCause}
              onChange={(e) => setActualCause(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            >
              {causeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
              Technician Notes / Evidence (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Found damaged RJ45 clip at distribution patch panel."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
            >
              Submit Feedback & Train Model
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
