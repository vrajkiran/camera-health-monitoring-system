import React from 'react';
import { IncidentItem } from '../../types/incident';

interface SimpleIncidentCardProps {
  incident: IncidentItem;
  onAcknowledge: (id: number) => void;
}

export const SimpleIncidentCard: React.FC<SimpleIncidentCardProps> = ({
  incident,
  onAcknowledge,
}) => {
  const isCritical = incident.severity === 'CRITICAL';
  const isAcknowledged = incident.status === 'ACKNOWLEDGED' || Boolean(incident.acknowledged_by);
  const isResolved = incident.status === 'RESOLVED';

  // 3-Stage Progress: 1 = Detected, 2 = In Review / Dispatched, 3 = Resolved (ISSUE-13)
  const currentStage = isResolved ? 3 : isAcknowledged ? 2 : (incident.escalation_stage || 1);

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow transition-all space-y-4">
      {/* Top Header: Camera, Location, Severity */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              isCritical
                ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400'
                : 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">videocam</span>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {incident.camera_name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {incident.location || 'Campus Surveillance Network'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
              isCritical
                ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border-rose-200 dark:border-rose-800'
                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200 dark:border-amber-800'
            }`}
          >
            {incident.severity}
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            #{incident.id}
          </span>
        </div>
      </div>

      {/* Issue Description & AI Diagnosis */}
      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 text-xs space-y-1.5">
        <div className="flex items-start gap-2">
          <span className="text-slate-400 font-semibold min-w-[70px]">Issue:</span>
          <span className="text-slate-800 dark:text-slate-200 font-medium">
            {incident.issue_description || 'Camera heartbeat dropped; RTSP stream not responding.'}
          </span>
        </div>
        {incident.ai_diagnosis && (
          <div className="flex items-start gap-2 pt-1 border-t border-slate-200/60 dark:border-slate-800/60">
            <span className="text-blue-500 dark:text-blue-400 font-semibold min-w-[70px] flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">auto_fix_high</span>
              Diagnosis:
            </span>
            <span className="text-slate-600 dark:text-slate-400">
              {incident.ai_diagnosis}
            </span>
          </div>
        )}
      </div>

      {/* Linear 3-Step Escalation Progress Indicator (ISSUE-13) */}
      <div className="pt-2">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 px-1">
          <span className={currentStage >= 1 ? 'text-blue-600 dark:text-blue-400 font-bold' : ''}>
            1. Detected
          </span>
          <span className={currentStage >= 2 ? 'text-blue-600 dark:text-blue-400 font-bold' : ''}>
            2. In Review {incident.assigned_tech ? `(${incident.assigned_tech})` : ''}
          </span>
          <span className={currentStage >= 3 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : ''}>
            3. Resolved
          </span>
        </div>

        {/* Progress Bar with 3 Dots */}
        <div className="relative flex items-center justify-between">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-100 dark:bg-slate-800 rounded-full z-0" />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 dark:bg-blue-500 rounded-full z-0 transition-all duration-300"
            style={{
              width: currentStage === 1 ? '0%' : currentStage === 2 ? '50%' : '100%',
            }}
          />

          {/* Dot 1 */}
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center z-10 text-[10px] font-bold ${
              currentStage >= 1
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
            }`}
          >
            ✓
          </div>

          {/* Dot 2 */}
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center z-10 text-[10px] font-bold ${
              currentStage >= 2
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
            }`}
          >
            {currentStage > 2 ? '✓' : '2'}
          </div>

          {/* Dot 3 */}
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center z-10 text-[10px] font-bold ${
              currentStage >= 3
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
            }`}
          >
            {currentStage >= 3 ? '✓' : '3'}
          </div>
        </div>
      </div>

      {/* Card Actions Footer (ISSUE-05: Acknowledge Incident button) */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">
          Detected: {new Date(incident.first_detected || Date.now()).toLocaleTimeString()}
        </span>

        <div className="flex items-center gap-2">
          {isAcknowledged ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              <span>Acknowledged {incident.acknowledged_by ? `by ${incident.acknowledged_by}` : ''}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onAcknowledge(incident.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-sm transition-all"
            >
              <span className="material-symbols-outlined text-[16px]">check</span>
              <span>Acknowledge Incident</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
