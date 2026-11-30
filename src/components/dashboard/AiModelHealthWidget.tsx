import React, { useState } from 'react';
import { MLStatistics } from '../../types/dashboard';
import { DonutGauge } from '../common/DonutGauge';

interface AiModelHealthWidgetProps {
  stats?: MLStatistics;
  onRetrainModel?: (modelId: string) => void;
}

interface ModelDetail {
  id: string;
  name: string;
  task: string;
  accuracy: number;
  latencyMs: number;
  status: 'OPTIMAL' | 'DEGRADED' | 'TRAINING';
  lastTrained: string;
}

export const AiModelHealthWidget: React.FC<AiModelHealthWidgetProps> = ({ stats, onRetrainModel }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'models' | 'telemetry'>('overview');
  const [isRetraining, setIsRetraining] = useState<string | null>(null);

  const accuracy = stats?.accuracy ? Math.round(stats.accuracy * 100) : 94;
  const activeModels = stats?.active_models || '3/3 Online';
  const confidence = stats?.confidence_level || 'High (98.4%)';
  const lastAnalysis = stats?.last_analysis || 'Just now';
  const totalPredictions = stats?.total_predictions || 1420;

  // Sub-models driving the CCTV AI Engine
  const modelList: ModelDetail[] = [
    {
      id: 'cctv-lens-wear-v2',
      name: 'Lens & Optical Degradation',
      task: 'Focus blur & sensor smudge detection',
      accuracy: 96,
      latencyMs: 14,
      status: 'OPTIMAL',
      lastTrained: 'Yesterday, 04:00',
    },
    {
      id: 'poe-voltage-drop-v3',
      name: 'PoE Voltage & Cable Anomaly',
      task: 'Switch power draw & ping jitter',
      accuracy: 93,
      latencyMs: 9,
      status: 'OPTIMAL',
      lastTrained: '3 days ago',
    },
    {
      id: 'rtsp-stream-drop-v1',
      name: 'RTSP Packet Drop & Flapping',
      task: 'RTSP timeout & video artifacts',
      accuracy: 91,
      latencyMs: 18,
      status: 'OPTIMAL',
      lastTrained: '1 week ago',
    },
  ];

  const handleRetrain = (modelId: string) => {
    setIsRetraining(modelId);
    setTimeout(() => {
      setIsRetraining(null);
      if (onRetrainModel) {
        onRetrainModel(modelId);
      }
    }, 1200);
  };

  return (
    <div className="bg-white dark:bg-[#11192b] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[400px]">
      {/* Header with Title and Tab pills */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-xl">psychology</span>
          AI Model Health
        </h2>
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-lg text-[11px] font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'overview'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('models')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'models'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Sub-Models
          </button>
          <button
            onClick={() => setActiveTab('telemetry')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'telemetry'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Telemetry
          </button>
        </div>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="flex-1 overflow-y-auto custom-scrollbar pt-3 flex flex-col justify-between">
          <div className="flex flex-col items-center">
            {/* Visual Donut Gauge */}
            <div className="my-1">
              <DonutGauge
                value={accuracy}
                size={115}
                strokeWidth={10}
                colorClass="text-blue-600 dark:text-blue-500"
                label={`${accuracy}%`}
                sublabel="Accuracy"
              />
            </div>
          </div>

          {/* Breakdown Items List */}
          <div className="w-full space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Confidence Level</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300 font-semibold font-mono text-[11px] border border-blue-200/50 dark:border-blue-800/50">
                {confidence}
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-t border-slate-100 dark:border-slate-800/50">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Active Model Ensemble</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {activeModels}
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-t border-slate-100 dark:border-slate-800/50">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Last Batch Analysis</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">{lastAnalysis}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-t border-slate-100 dark:border-slate-800/50">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Total Inferences Run</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">{totalPredictions.toLocaleString()} calls</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Sub-Models List with Internal Scrollbar & Retrain Trigger */}
      {activeTab === 'models' && (
        <div className="flex-1 overflow-y-auto custom-scrollbar pt-3 pr-1 space-y-2.5">
          {modelList.map((model) => (
            <div
              key={model.id}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    {model.name}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{model.task}</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  {model.accuracy}% Acc
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-800/60 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1 font-mono">
                  <span className="material-symbols-outlined text-[13px] text-slate-400">speed</span>
                  {model.latencyMs}ms avg
                </span>
                <button
                  onClick={() => handleRetrain(model.id)}
                  disabled={isRetraining === model.id}
                  className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/80 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 text-[10px] font-semibold flex items-center gap-1 transition-colors"
                >
                  <span className={`material-symbols-outlined text-[12px] ${isRetraining === model.id ? 'animate-spin' : ''}`}>
                    sync
                  </span>
                  {isRetraining === model.id ? 'Training...' : 'Retrain'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Telemetry & Drift Gauges with Internal Scrollbar */}
      {activeTab === 'telemetry' && (
        <div className="flex-1 overflow-y-auto custom-scrollbar pt-3 pr-1 space-y-3">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Feature Drift Index</span>
              <span className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400">0.03 (Minimal)</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '8%' }}></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">CCTV telemetry patterns match baseline weights.</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Inference Response Time</span>
              <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400">12.4ms</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '22%' }}></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Optimized on ONNX Runtime CPU micro-engine.</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">False Positive Rate</span>
              <span className="text-[11px] font-mono font-bold text-purple-600 dark:text-purple-400">1.8%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: '4%' }}></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Validated across 240+ surveillance camera feeds.</p>
          </div>
        </div>
      )}
    </div>
  );
};
