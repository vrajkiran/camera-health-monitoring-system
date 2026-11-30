import { apiRequest, downloadBlob } from './api';
import {
  EnterpriseReportDetail,
  EnterpriseReportItem,
  GenerateReportResult,
  ReportPeriod,
} from '../types/report';

/**
 * Service handling Enterprise Reports & Compliance data and raw file streaming.
 * Resolves ISSUE-18: Native blob downloading without JSON parsing crashes.
 */
export const reportService = {
  /**
   * Downloads a CSV report using direct binary/blob streaming.
   */
  async downloadCsv(period: ReportPeriod): Promise<{ ok: boolean; filename: string }> {
    const endpoint = `/api/reports/${period}`;
    return downloadBlob(endpoint, `${period}-report.csv`);
  },

  /**
   * Fetches list of archived enterprise reports (daily or monthly).
   */
  async getReportsList(type: 'daily' | 'monthly' = 'daily'): Promise<EnterpriseReportItem[]> {
    const list = await apiRequest<EnterpriseReportItem[]>(`/api/enterprise-reports/${type}`);
    return list.map((item) => ({ ...item, report_type: type }));
  },

  /**
   * Fetches both daily and monthly reports merged and sorted by generation time.
   */
  async getAllReports(): Promise<EnterpriseReportItem[]> {
    const [daily, monthly] = await Promise.allSettled([
      this.getReportsList('daily'),
      this.getReportsList('monthly'),
    ]);

    const dailyList = daily.status === 'fulfilled' ? daily.value : [];
    const monthlyList = monthly.status === 'fulfilled' ? monthly.value : [];

    const merged = [...dailyList, ...monthlyList];
    merged.sort((a, b) => new Date(b.generation_time).getTime() - new Date(a.generation_time).getTime());
    return merged;
  },

  /**
   * Fetches full detail of an enterprise report including HTML copy.
   */
  async getReportDetail(type: 'daily' | 'monthly', id: number): Promise<EnterpriseReportDetail> {
    return apiRequest<EnterpriseReportDetail>(`/api/enterprise-reports/${type}/${id}`);
  },

  /**
   * Generates a new executive daily report.
   */
  async generateDaily(sendEmail: boolean = false): Promise<GenerateReportResult> {
    return apiRequest<GenerateReportResult>('/api/enterprise-reports/daily/generate', {
      method: 'POST',
      body: JSON.stringify({ send_email: sendEmail }),
    });
  },

  /**
   * Generates a new executive monthly report.
   */
  async generateMonthly(): Promise<GenerateReportResult> {
    return apiRequest<GenerateReportResult>('/api/enterprise-reports/monthly/generate', {
      method: 'POST',
    });
  },
};
