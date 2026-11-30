import React from 'react';
import { EnterpriseReportDetail } from '../../types/report';

interface ReportHtmlModalProps {
  report: EnterpriseReportDetail | null;
  onClose: () => void;
}

export const ReportHtmlModal: React.FC<ReportHtmlModalProps> = ({ report, onClose }) => {
  if (!report) return null;

  const handlePrint = () => {
    const iframe = document.getElementById('report-preview-frame') as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600">article</span>
              Executive Report #{report.id} ({report.report_date})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Generated: {new Date(report.generation_time).toLocaleString()} by {report.generated_by}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 hover:bg-blue-100 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">print</span>
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Content iframe */}
        <div className="flex-1 overflow-hidden p-4 bg-slate-100 dark:bg-slate-950/50">
          <iframe
            id="report-preview-frame"
            srcDoc={report.html_copy}
            title={`Report #${report.id}`}
            className="w-full h-[65vh] rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
          />
        </div>
      </div>
    </div>
  );
};
