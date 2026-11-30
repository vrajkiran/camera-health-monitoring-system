import { useState, useEffect, useCallback } from 'react';
import { reportService } from '../services/reportService';
import {
  EnterpriseReportDetail,
  EnterpriseReportItem,
  ReportFormat,
  ReportPeriod,
} from '../types/report';

export function useReportsData() {
  const [reports, setReports] = useState<EnterpriseReportItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Form selections
  const [selectedPeriod, setSelectedPeriod] = useState<ReportPeriod>('daily');
  const [selectedFormat, setSelectedFormat] = useState<ReportFormat>('csv');
  const [sendEmail, setSendEmail] = useState(true);

  // Report detail modal preview
  const [selectedReportDetail, setSelectedReportDetail] = useState<EnterpriseReportDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await reportService.getAllReports();
      setReports(data);
    } catch (e: any) {
      setError(e.message || 'Failed to load reports archive.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      if (selectedFormat === 'csv') {
        // Direct download CSV
        await reportService.downloadCsv(selectedPeriod);
        showToast(`${selectedPeriod.toUpperCase()} CSV report downloaded successfully!`);
      } else {
        // Generate Executive Enterprise Report (daily or monthly)
        if (selectedPeriod === 'monthly') {
          const res = await reportService.generateMonthly();
          showToast(`Monthly Executive Report #${res.report_id} generated!`);
        } else {
          const res = await reportService.generateDaily(sendEmail);
          showToast(`Daily Executive Report #${res.report_id} generated!`);
        }
      }
      await fetchReports();
    } catch (e: any) {
      showToast(e.message || 'Report generation failed.', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadCsv = async (period: ReportPeriod) => {
    setDownloading(true);
    try {
      const res = await reportService.downloadCsv(period);
      showToast(`Downloaded ${res.filename}`);
    } catch (e: any) {
      showToast(e.message || 'CSV download failed.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  const handleViewHtml = async (item: EnterpriseReportItem) => {
    setLoadingDetail(true);
    try {
      const detail = await reportService.getReportDetail(item.report_type, item.id);
      setSelectedReportDetail(detail);
    } catch (e: any) {
      showToast(e.message || 'Failed to fetch report HTML preview.', 'error');
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedReportDetail(null);
  };

  return {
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
    loadingDetail,
    handleGenerate,
    handleDownloadCsv,
    handleViewHtml,
    handleCloseModal,
    refresh: fetchReports,
  };
}
