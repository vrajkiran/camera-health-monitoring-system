export type IncidentSeverity = 'CRITICAL' | 'WARNING' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';
export type IncidentStatus = 'OPEN' | 'NEW' | 'NOTIFIED' | 'ACKNOWLEDGED' | 'IN_PROGRESS' | 'RESOLVED';

export interface IncidentItem {
  id: number;
  incident_id?: number;
  camera_id: number;
  camera_name: string;
  location?: string;
  status: IncidentStatus;
  severity: IncidentSeverity;
  issue_description?: string;
  ai_diagnosis?: string;
  first_detected?: string;
  created_at?: string;
  resolved_time?: string;
  acknowledged_by?: string;
  acknowledged_at?: string;
  assigned_tech?: string;
  escalation_stage?: 1 | 2 | 3;
  switch_id?: string;
  switch_port?: string;
}

export interface AlertItem {
  id: number;
  camera_id?: number;
  camera_name?: string;
  alert_type: string;
  message: string;
  is_read: boolean | number;
  sent_at: string;
  severity?: IncidentSeverity;
  diagnosis?: string;
  recommended_action?: string;
  resolution_status?: string;
}

export interface EscalationItem {
  id: number;
  incident_id?: number;
  camera_id?: number;
  level?: number;
  status?: string;
  triggered_at?: string;
  notification_channel?: string;
  notes?: string;
}

export interface IncidentSummaryStats {
  open_incidents: number;
  critical_incidents: number;
  warning_incidents: number;
  unread_alerts: number;
  sound_enabled: boolean;
}
