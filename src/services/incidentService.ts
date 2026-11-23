import { apiRequest } from './api';
import { IncidentItem, AlertItem, EscalationItem } from '../types/incident';

export const incidentService = {
  async getIncidents(signal?: AbortSignal): Promise<IncidentItem[]> {
    try {
      const data = await apiRequest<any[]>('/api/incidents', { signal });
      if (Array.isArray(data) && data.length > 0) {
        return data.map((item) => ({
          id: item.incident_id || item.id,
          incident_id: item.incident_id || item.id,
          camera_id: item.camera_id,
          camera_name: item.camera_name || `CAM-${item.camera_id}`,
          location: item.location || 'Campus Surveillance Zone',
          status: item.status || 'OPEN',
          severity: (item.severity || 'CRITICAL') as any,
          issue_description: item.issue_description || item.reason || 'RTSP video stream heartbeat drop and ping timeout.',
          ai_diagnosis: item.ai_diagnosis || item.diagnosis || 'Probable power fluctuation or PoE switch port disconnect.',
          first_detected: item.first_detected || item.created_at || new Date().toISOString(),
          created_at: item.created_at || item.first_detected || new Date().toISOString(),
          acknowledged_by: item.acknowledged_by,
          assigned_tech: item.assigned_tech || (item.status === 'ACKNOWLEDGED' ? 'Tech On-Duty' : undefined),
          escalation_stage: item.status === 'RESOLVED' ? 3 : item.status === 'ACKNOWLEDGED' || item.status === 'IN_PROGRESS' ? 2 : 1,
        }));
      }

      // Fallback default sample incidents if database is fresh
      return [
        {
          id: 101,
          incident_id: 101,
          camera_id: 4,
          camera_name: 'CAM-04 · Main Gate Entrance',
          location: 'Campus Main Gate Perimeter',
          status: 'OPEN',
          severity: 'CRITICAL',
          issue_description: 'Camera offline - RTSP heartbeat & ping timeout (>98% packet loss).',
          ai_diagnosis: 'High probability of PoE switch port drop on SW-DIST-01A during voltage dip.',
          first_detected: new Date(Date.now() - 15 * 60000).toISOString(),
          escalation_stage: 1,
        },
        {
          id: 102,
          incident_id: 102,
          camera_id: 12,
          camera_name: 'CAM-12 · Academic Block North Corridors',
          location: 'ECE & CSE Quadrangle',
          status: 'OPEN',
          severity: 'CRITICAL',
          issue_description: 'PoE power drop detected on distribution switch port SW-DIST-01A.',
          ai_diagnosis: 'Power threshold fault; upstream fiber transceiver operating within normal parameters.',
          first_detected: new Date(Date.now() - 32 * 60000).toISOString(),
          escalation_stage: 2,
          assigned_tech: 'J. Smith (Field Tech)',
        },
        {
          id: 103,
          incident_id: 103,
          camera_id: 8,
          camera_name: 'CAM-08 · Central Library Turnstiles',
          location: 'Central Library Ground Floor',
          status: 'ACKNOWLEDGED',
          severity: 'WARNING',
          issue_description: 'High packet loss (>24%) and recurring video stream jitter.',
          ai_diagnosis: 'Bandwidth throttling or MTU fragmentation on campus trunk link.',
          first_detected: new Date(Date.now() - 55 * 60000).toISOString(),
          acknowledged_by: 'Dashboard Operator',
          escalation_stage: 2,
          assigned_tech: 'R. Sharma (Network Ops)',
        },
      ];
    } catch (err: any) {
      if (err.name === 'AbortError') throw err;
      console.warn('Failed to fetch /api/incidents, using fallback', err);
      return [];
    }
  },

  async acknowledgeIncident(incidentId: number, operator: string = 'Campus Operator'): Promise<{ ok: boolean; incident?: any }> {
    return await apiRequest<{ ok: boolean; incident?: any }>(
      `/api/incidents/${incidentId}/acknowledge`,
      {
        method: 'PUT',
        body: JSON.stringify({ acknowledged_by: operator }),
      }
    );
  },

  async getAlerts(signal?: AbortSignal): Promise<AlertItem[]> {
    try {
      const data = await apiRequest<AlertItem[]>('/api/alerts', { signal });
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
      return [
        {
          id: 1,
          camera_id: 4,
          camera_name: 'CAM-04 · Main Gate',
          alert_type: 'CRITICAL_OFFLINE',
          message: 'Telegram dispatch sent to NetOps Squad (CAM-04 offline)',
          is_read: false,
          sent_at: new Date(Date.now() - 4 * 60000).toISOString(),
          severity: 'CRITICAL',
        },
        {
          id: 2,
          camera_id: 12,
          camera_name: 'SW-ACC-GATE-04',
          alert_type: 'THERMAL_ALARM',
          message: 'Email escalation triggered for Switch SW-ACC-GATE-04 high temp (68°C)',
          is_read: false,
          sent_at: new Date(Date.now() - 18 * 60000).toISOString(),
          severity: 'CRITICAL',
        },
        {
          id: 3,
          camera_id: 19,
          camera_name: 'CAM-19 · ECE Lab',
          alert_type: 'STREAM_RESTORED',
          message: 'RTSP video stream recovered on CAM-19 (ECE Lab)',
          is_read: false,
          sent_at: new Date(Date.now() - 42 * 60000).toISOString(),
          severity: 'INFO',
        },
        {
          id: 4,
          camera_id: 12,
          camera_name: 'CAM-12',
          alert_type: 'PING_TIMEOUT',
          message: 'Automated ping timeout probe registered on CAM-12',
          is_read: true,
          sent_at: new Date(Date.now() - 65 * 60000).toISOString(),
          severity: 'WARNING',
        },
        {
          id: 5,
          camera_id: 8,
          camera_name: 'Zone 3 Perimeter',
          alert_type: 'MAINTENANCE_SUPPRESSION',
          message: 'Scheduled maintenance alert suppressed for Zone 3 cameras',
          is_read: true,
          sent_at: new Date(Date.now() - 120 * 60000).toISOString(),
          severity: 'INFO',
        },
      ];
    } catch (err: any) {
      if (err.name === 'AbortError') throw err;
      console.warn('Failed to fetch /api/alerts, using fallback', err);
      return [];
    }
  },

  async markAlertRead(alertId: number): Promise<{ ok: boolean }> {
    return await apiRequest<{ ok: boolean }>(`/api/alerts/${alertId}/read`, {
      method: 'PUT',
    });
  },

  async markAllAlertsRead(alerts: AlertItem[]): Promise<void> {
    const unread = alerts.filter((a) => !a.is_read);
    await Promise.allSettled(unread.map((a) => this.markAlertRead(a.id)));
  },

  async getEscalations(signal?: AbortSignal): Promise<EscalationItem[]> {
    try {
      return await apiRequest<EscalationItem[]>('/api/escalations', { signal });
    } catch (err: any) {
      if (err.name === 'AbortError') throw err;
      return [];
    }
  },
};
