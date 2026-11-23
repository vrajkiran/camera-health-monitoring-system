export interface RootCauseSummary {
  accuracy_pct: number;
  validated_reviews: number;
  dominant_cause: string;
  dominant_pct: number;
  total_anomalies: number;
}

export interface CauseBreakdownItem {
  id: string;
  cause: string;
  percentage: number;
  occurrences: number;
  color: string;
  annotation: string;
}

export interface DiagnosticReviewItem {
  id: number;
  camera_id?: number;
  camera_name: string;
  location: string;
  switch_info?: string;
  ip_address?: string;
  diagnosis: string;
  confidence: number;
  diagnosed_time: string;
  status: 'PENDING' | 'VERIFIED' | 'DISPUTED';
  verified_by?: string;
  actual_cause?: string;
}

export interface AIFeedbackPayload {
  incident_id: number;
  diagnosis_correct: boolean;
  operator: string;
  actual_cause?: string;
  resolution_notes?: string;
}
