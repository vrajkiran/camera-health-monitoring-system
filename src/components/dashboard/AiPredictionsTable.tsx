import React, { useState } from 'react';
import { PredictionItem } from '../../types/dashboard';

interface AiPredictionsTableProps {
  predictions: PredictionItem[];
  onViewAll?: () => void;
}

export const AiPredictionsTable: React.FC<AiPredictionsTableProps> = ({
  predictions,
  onViewAll,
}) => {
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');

  // Fallback demo data matching the CCTV monitoring specification
  const rawItems: PredictionItem[] = predictions.length > 0 ? predictions : [
    {
      camera_id: 102,
      camera_name: 'CAM-N-102',
      location: 'North Gate Perimeter',
      risk_level: 'HIGH',
      failure_probability: 0.89,
      confidence_score: 89,
      expected_failure_window: '72 HOURS (PoE Degradation)',
      predicted_issue: 'Voltage Drop / PoE Instability',
    },
    {
      camera_id: 405,
      camera_name: 'CAM-E-405',
      location: 'East Wing Hallway',
      risk_level: 'MEDIUM',
      failure_probability: 0.82,
      confidence_score: 82,
      expected_failure_window: '5 DAYS (Lens Motor Wear)',
      predicted_issue: 'Lens Focus Delay',
    },
    {
      camera_id: 202,
      camera_name: 'SW-CORE-02',
      location: 'Server Room B Rack 4',
      risk_level: 'MEDIUM',
      failure_probability: 0.76,
      confidence_score: 76,
      expected_failure_window: '14 DAYS (Thermal Anomaly)',
      predicted_issue: 'Chassis Fan Degradation',
    },
    {
      camera_id: 301,
      camera_name: 'CAM-S-301',
      location: 'South Loading Dock',
      risk_level: 'HIGH',
      failure_probability: 0.91,
      confidence_score: 91,
      expected_failure_window: '48 HOURS (Cable Fault)',
      predicted_issue: 'RTSP Packet Loss > 35%',
    },
    {
      camera_id: 105,
      camera_name: 'CAM-W-105',
      location: 'West Parking Deck L2',
      risk_level: 'LOW',
      failure_probability: 0.45,
      confidence_score: 80,
      expected_failure_window: '30 DAYS (Scheduled Check)',
      predicted_issue: 'IR Night Cut Filter Click Delay',
    },
  ];

  const items = rawItems.filter((item) => {
    if (filterSeverity === 'ALL') return true;
    return item.risk_level === filterSeverity;
  });

  return (
    <div className="bg-white dark:bg-[#11192b] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[400px]">
      <div className="flex flex-wrap justify-between items-center gap-2 mb-3 pb-3 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-xl">online_prediction</span>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            AI Failure Predictions
          </h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono font-medium">
            {items.length} detected
          </span>
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-1">
          {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${
                filterSeverity === sev
                  ? 'bg-blue-600 text-white shadow-xs'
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

      {/* Scrollable Container with Custom Scrollbar */}
      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[560px]">
          <thead className="sticky top-0 bg-white dark:bg-[#11192b] z-10">
            <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              <th className="py-2 px-3">Asset</th>
              <th className="py-2 px-3">Location</th>
              <th className="py-2 px-3">Expected Failure & Issue</th>
              <th className="py-2 px-3 text-right">Confidence</th>
            </tr>
          </thead>
          <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
            {items.map((item, index) => {
              const isSwitch = item.camera_name.startsWith('SW-');
              return (
                <tr
                  key={item.id ?? index}
                  className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors"
                >
                  <td className="py-2.5 px-3 flex items-center gap-2 text-slate-900 dark:text-white font-semibold">
                    <span className="material-symbols-outlined text-amber-500 text-[18px]">
                      {isSwitch ? 'router' : 'videocam'}
                    </span>
                    <div>
                      <div>{item.camera_name}</div>
                      <span className={`text-[10px] font-mono uppercase px-1.5 py-0.2 rounded ${
                        item.risk_level === 'HIGH'
                          ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300'
                          : item.risk_level === 'MEDIUM'
                          ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300'
                          : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300'
                      }`}>
                        {item.risk_level} RISK
                      </span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">
                    {item.location || 'Campus Perimeter'}
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="text-amber-600 dark:text-amber-400 font-semibold text-xs">
                      {item.expected_failure_window}
                    </div>
                    {item.predicted_issue && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.predicted_issue}
                      </div>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-mono text-[11px] font-bold border border-blue-200/50 dark:border-blue-800/50">
                      {item.confidence_score}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
