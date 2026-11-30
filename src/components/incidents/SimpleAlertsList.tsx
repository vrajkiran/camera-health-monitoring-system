import React from 'react';
import { AlertItem } from '../../types/incident';

interface SimpleAlertsListProps {
  alerts: AlertItem[];
  onMarkRead: (id: number) => void;
  onMarkAllRead: () => void;
}

export const SimpleAlertsList: React.FC<SimpleAlertsListProps> = ({
  alerts,
  onMarkRead,
  onMarkAllRead,
}) => {
  const unreadCount = alerts.filter((a) => !a.is_read).length;

  return (
    <div className="bg-white dark:bg-[#11192b] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Alert Notifications Feed
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {unreadCount} unread alert{unreadCount === 1 ? '' : 's'} requiring review
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-blue-200 dark:border-blue-800 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">done_all</span>
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Alerts Items List */}
      {alerts.length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-xs">
          No alert notifications recorded.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-[580px] overflow-y-auto custom-scrollbar">
          {alerts.map((alert) => {
            const isUnread = !alert.is_read;
            const isCritical = alert.severity === 'CRITICAL';

            return (
              <div
                key={alert.id}
                className={`p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors ${
                  isUnread
                    ? 'bg-blue-50/30 dark:bg-blue-950/20'
                    : 'hover:bg-slate-50/50 dark:hover:bg-slate-900/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      isCritical
                        ? 'bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                        : isUnread
                        ? 'bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {alert.message.toLowerCase().includes('telegram')
                        ? 'send'
                        : alert.message.toLowerCase().includes('email')
                        ? 'mail'
                        : 'notifications'}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {alert.camera_name || 'System Broadcast'}
                      </span>
                      {isUnread && (
                        <span className="w-2 h-2 rounded-full bg-blue-600" />
                      )}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-0.5">
                      {alert.message}
                    </p>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      {new Date(alert.sent_at).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Mark as Read Button (ISSUE-08) */}
                <div className="shrink-0">
                  {isUnread ? (
                    <button
                      type="button"
                      onClick={() => onMarkRead(alert.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
                      title="Mark as read"
                    >
                      <span className="material-symbols-outlined text-[16px]">check</span>
                      <span className="hidden sm:inline">Mark Read</span>
                    </button>
                  ) : (
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px] text-emerald-500">done</span>
                      Read
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
