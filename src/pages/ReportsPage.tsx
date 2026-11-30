import React from 'react';
import { useReportsData } from '../hooks/useReportsData';
import { ReportsHeader } from '../components/reports/ReportsHeader';
import { ReportGeneratorCard } from '../components/reports/ReportGeneratorCard';
import { ReportsArchiveTable } from '../components/reports/ReportsArchiveTable';
import { ReportHtmlModal } from '../components/reports/ReportHtmlModal';

export const ReportsPage: React.FC = () => {
  const {
    reports,
    loading,
    generating,
    downloading,
    error,
    toast,
    selectedPeriod,
    setSelectedPeriod,
    selectedFormat,
    setSelectedFormat,
    sendEmail,
    setSendEmail,
    selectedReportDetail,
    handleGenerate,
    handleDownloadCsv,
    handleViewHtml,
    handleCloseModal,
    refresh,
  } = useReportsData();

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-fade-in">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg border text-xs font-bold flex items-center gap-2 transition-all ${
            toast.type === 'error'
              ? 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950 dark:text-rose-200 dark:border-rose-800'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {toast.type === 'error' ? 'error' : 'check_circle'}
          </span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <ReportsHeader />

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">warning</span>
          <span>{error}</span>
        </div>
      )}

      {/* Generator Card */}
      <ReportGeneratorCard
        selectedPeriod={selectedPeriod}
        onSelectPeriod={setSelectedPeriod}
        selectedFormat={selectedFormat}
        onSelectFormat={setSelectedFormat}
        sendEmail={sendEmail}
        onToggleEmail={setSendEmail}
        generating={generating}
        onGenerate={handleGenerate}
      />

      {/* Reports Archive */}
      <ReportsArchiveTable
        reports={reports}
        loading={loading}
        downloading={downloading}
        onDownloadCsv={handleDownloadCsv}
        onViewHtml={handleViewHtml}
        onRefresh={refresh}
      />

      {/* Report Detail Modal */}
      <ReportHtmlModal report={selectedReportDetail} onClose={handleCloseModal} />
    </div>
  );
};
