import React, { useState } from 'react';
import { IncidentItem } from '../../types/dashboard';

interface RecentIncidentsWidgetProps {
  incidents: IncidentItem[];
  onViewAll?: () => void;
}

export const RecentIncidentsWidget: React.FC<RecentIncidentsWidgetProps> = ({
  incidents,
  onViewAll,
}) => {
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');

  const rawItems: IncidentItem[] = incidents.length > 0 ? incidents : [
    {
      id: 1,
      camera_id: 201,
      camera_name: 'CAM-S-201',
      severity: 'CRITICAL',
      status: 'OPEN',
      root_cause: 'Connection Lost (Ping Timeout)',
      created_at: '10:42 AM',
    },
    {
      id: 2,
      camera_id: 102,
      camera_name: 'CAM-N-102',
      severity: 'WARNING',
      status: 'INVESTIGATING',
      root_cause: 'High Latency (120ms)',
      created_at: '08:15 AM',
    },
    {
      id: 3,
      camera_id: 304,
      camera_name: 'SW-EDGE-04',
      severity: 'CRITICAL',
      status: 'RESOLVED',
      root_cause: 'Port 8 Flapping',
      created_at: 'Yesterday, 14:30',
    },
    {
      id: 4,
      camera_id: 305,
      camera_name: 'CAM-W-304',
      severity: 'WARNING',
      status: 'RESOLVED',
      root_cause: 'Video Stream Artifacts',
      created_at: 'Yesterday, 09:12',
    },
    {
      id: 5,
      camera_id: 108,
      camera_name: 'CAM-N-108',
      severity: 'CRITICAL',
      status: 'OPEN',
      root_cause: 'No RTSP Video Feed Received',
      created_at: 'Nov 29, 21:05',
    },
  ];

  const items = rawItems.filter((item) => {
    if (filterSeverity === 'ALL') return true;
    return item.severity === filterSeverity;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'OPEN':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[10px] font-semibold border border-slate-200 dark:border-slate-700">
            Open
          </span>
        );
      case 'INVESTIGATING':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-mono text-[10px] font-semibold border border-blue-200/60 dark:border-blue-800/60">
            Investigating
          </span>
        );
      case 'RESOLVED':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] font-semibold border border-emerald-200/60 dark:border-emerald-800/60">
            Resolved
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 text-[10px]">
            {status}
          </span>
        );
    }
  };

  const getSeverityPill = (severity: string) => {
    if (severity === 'CRITICAL') {
      return (
        <span className="text-rose-600 dark:text-rose-400 font-bold text-xs flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
          Critical
        </span>
      );
    }
    return (
      <span className="text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
        Warning
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-[#11192b] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[380px]">
      <div className="flex flex-wrap justify-between items-center gap-2 mb-3 pb-3 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-rose-500 text-xl">warning</span>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Recent Incidents & Root Causes
          </h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono font-medium">
            {items.length} incidents
          </span>
        </div>

        <div className="flex items-center gap-1">
          {['ALL', 'CRITICAL', 'WARNING'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${
                filterSeverity === sev
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {sev}
            </button>
          ))}
          {onViewAll && (
            <button
              onClick={onViewAll}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 ml-2"
            >
              View All
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[560px]">
          <thead className="sticky top-0 bg-white dark:bg-[#11192b] z-10">
            <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              <th className="py-2 px-3">Camera / Asset</th>
              <th className="py-2 px-3">Severity</th>
              <th className="py-2 px-3">Root Cause Diagnosis</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3 text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
            {items.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors"
              >
                <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-slate-400 text-[18px]">videocam</span>
                  <span>{item.camera_name}</span>
                </td>
                <td className="py-2.5 px-3">{getSeverityPill(item.severity)}</td>
                <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">
                  {item.root_cause || 'Diagnostic In Progress'}
                </td>
                <td className="py-2.5 px-3">{getStatusBadge(item.status)}</td>
                <td className="py-2.5 px-3 text-right text-slate-500 dark:text-slate-400 text-[11px] font-mono">
                  {item.created_at || 'Just now'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
