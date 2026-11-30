export type ReportPeriod = 'daily' | 'weekly' | 'monthly';
export type ReportFormat = 'csv' | 'pdf';

export interface EnterpriseReportItem {
  id: number;
  report_date: string;
  generation_time: string;
  generated_by: string;
  archived?: number | boolean;
  report_type: 'daily' | 'monthly';
  report_period?: string;
}

export interface EnterpriseReportDetail {
  id: number;
  report_period: string;
  report_date: string;
  generation_time: string;
  generated_by: string;
  html_copy: string;
  pdf_copy?: string;
  excel_copy?: string;
  summary_json?: string;
}

export interface GenerateReportResult {
  ok: boolean;
  report_id: number;
  html?: string;
  message?: string;
}
