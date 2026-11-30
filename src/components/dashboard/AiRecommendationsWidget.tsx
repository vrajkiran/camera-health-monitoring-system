import React, { useState } from 'react';
import { AIRecommendation } from '../../types/dashboard';

interface AiRecommendationsWidgetProps {
  recommendations: AIRecommendation[];
  onActionClick?: (item: AIRecommendation) => void;
}

export const AiRecommendationsWidget: React.FC<AiRecommendationsWidgetProps> = ({
  recommendations,
  onActionClick,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'HIGH' | 'MEDIUM'>('ALL');

  const items: AIRecommendation[] = recommendations.length > 0 ? recommendations : [
    {
      id: 'rec-1',
      priority: 'HIGH',
      title: 'Dispatch technician to CAM-S-201',
      description: 'Continuous offline state detected. Physical cable and PoE verification required.',
      target_asset: 'CAM-S-201',
    },
    {
      id: 'rec-2',
      priority: 'HIGH',
      title: 'Replace Cat6 Drop for CAM-N-102',
      description: 'PoE voltage drop exceeds 15% tolerance. Risk of sudden shutdown under IR load.',
      target_asset: 'CAM-N-102',
    },
    {
      id: 'rec-3',
      priority: 'MEDIUM',
      title: 'Schedule PoE Switch Audit (SW-CORE-02)',
      description: 'Multiple cameras on SW-CORE-02 showing power degradation within 72 hours.',
      target_asset: 'SW-CORE-02',
    },
    {
      id: 'rec-4',
      priority: 'MEDIUM',
      title: 'Clean Dome Enclosure for CAM-E-405',
      description: 'AI model detected 22% lens contrast degradation over 14 days.',
      target_asset: 'CAM-E-405',
    },
  ];

  const filteredItems = items.filter((rec) => {
    if (selectedFilter === 'ALL') return true;
    return rec.priority === selectedFilter;
  });

  return (
    <div className="bg-white dark:bg-[#11192b] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[380px]">
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-amber-500 text-xl">lightbulb</span>
          AI Recommendations
        </h2>
        <div className="flex gap-1">
          {(['ALL', 'HIGH', 'MEDIUM'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                selectedFilter === filter
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 flex-1 overflow-y-auto custom-scrollbar pr-1">
        {filteredItems.map((rec) => {
          const isHigh = rec.priority === 'HIGH';
          return (
            <div
              key={rec.id}
              onClick={() => onActionClick?.(rec)}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-1.5">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-extrabold uppercase font-mono tracking-wider ${
                    isHigh
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                  }`}
                >
                  {rec.priority}
                </span>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-600 transition-colors text-[18px]">
                  arrow_forward
                </span>
              </div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {rec.title}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {rec.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
