import React from 'react';
import { useRootCauseData } from '../hooks/useRootCauseData';
import { RootCauseHeader } from '../components/rootcause/RootCauseHeader';
import { RootCauseKpiRow } from '../components/rootcause/RootCauseKpiRow';
import { CauseDistributionList } from '../components/rootcause/CauseDistributionList';
import { DiagnosisValidationList } from '../components/rootcause/DiagnosisValidationList';
import { DisputeFeedbackModal } from '../components/rootcause/DisputeFeedbackModal';

export const RootCausePage: React.FC = () => {
  const {
    summary,
    causes,
    reviews,
    loading,
    chartRef,
    disputeItem,
    openDispute,
    closeDispute,
    handleConfirm,
    handleSubmitDispute,
    exportChartPng,
    handleRecalibrate,
    recalibrating,
  } = useRootCauseData();

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Page Header */}
      <RootCauseHeader
        onExportPng={exportChartPng}
        onRecalibrate={handleRecalibrate}
        isRecalibrating={recalibrating}
      />

      {/* Top 3 KPI Cards */}
      <RootCauseKpiRow summary={summary} />

      {/* Main Content Sections */}
      {loading && causes.length === 0 ? (
        <div className="p-16 text-center bg-white dark:bg-[#11192b] rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Synthesizing ML failure attribution telemetry...
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Section 1: Failure Distribution Breakdown (with export ref) */}
          <CauseDistributionList
            causes={causes}
            containerRef={chartRef}
          />

          {/* Section 2: Operator Feedback Loop */}
          <DiagnosisValidationList
            reviews={reviews}
            onConfirm={handleConfirm}
            onOpenDispute={openDispute}
          />
        </div>
      )}

      {/* Dispute Modal */}
      <DisputeFeedbackModal
        item={disputeItem}
        onClose={closeDispute}
        onSubmit={handleSubmitDispute}
      />
    </div>
  );
};
