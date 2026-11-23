import { useState, useEffect, useCallback, useMemo } from 'react';
import { IncidentItem, AlertItem, EscalationItem, IncidentSummaryStats } from '../types/incident';
import { incidentService } from '../services/incidentService';
import { useAudioAlert } from './useAudioAlert';

export function useIncidentsData() {
  const [incidents, setIncidents] = useState<IncidentItem[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [escalations, setEscalations] = useState<EscalationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'INCIDENTS' | 'ALERTS'>('INCIDENTS');
  const [severityFilter, setSeverityFilter] = useState<'ALL' | 'CRITICAL' | 'WARNING'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const { soundEnabled, toggleSound, playAlertChime } = useAudioAlert();

  const fetchData = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const [incData, alData, escData] = await Promise.all([
        incidentService.getIncidents(signal),
        incidentService.getAlerts(signal),
        incidentService.getEscalations(signal),
      ]);

      if (!signal?.aborted) {
        setIncidents(incData);
        setAlerts(alData);
        setEscalations(escData);
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load surveillance incidents');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);

    const interval = setInterval(() => {
      fetchData(controller.signal);
    }, 15000); // 15-second refresh

    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, [fetchData]);

  // Acknowledge incident action (ISSUE-05)
  const handleAcknowledge = useCallback(async (incidentId: number) => {
    try {
      await incidentService.acknowledgeIncident(incidentId, 'Operator J. Rao');
      setIncidents((prev) =>
        prev.map((inc) =>
          inc.id === incidentId
            ? {
                ...inc,
                status: 'ACKNOWLEDGED',
                acknowledged_by: 'Operator J. Rao',
                escalation_stage: 2,
                assigned_tech: inc.assigned_tech || 'Assigned to Shift Tech',
              }
            : inc
        )
      );
    } catch (err: any) {
      console.error('Failed to acknowledge incident:', err);
    }
  }, []);

  // Mark alert read (ISSUE-08)
  const handleMarkAlertRead = useCallback(async (alertId: number) => {
    try {
      await incidentService.markAlertRead(alertId);
      setAlerts((prev) =>
        prev.map((a) => (a.id === alertId ? { ...a, is_read: true } : a))
      );
    } catch (err: any) {
      console.error('Failed to mark alert as read:', err);
    }
  }, []);

  // Mark all alerts read (ISSUE-08)
  const handleMarkAllRead = useCallback(async () => {
    try {
      await incidentService.markAllAlertsRead(alerts);
      setAlerts((prev) => prev.map((a) => ({ ...a, is_read: true })));
    } catch (err: any) {
      console.error('Failed to mark all alerts read:', err);
    }
  }, [alerts]);

  // Memoized filtered incidents
  const filteredIncidents = useMemo(() => {
    return incidents.filter((inc) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        inc.camera_name.toLowerCase().includes(q) ||
        (inc.location && inc.location.toLowerCase().includes(q)) ||
        (inc.issue_description && inc.issue_description.toLowerCase().includes(q));

      const matchesSeverity =
        severityFilter === 'ALL' ||
        (severityFilter === 'CRITICAL' && inc.severity === 'CRITICAL') ||
        (severityFilter === 'WARNING' && (inc.severity === 'WARNING' || inc.severity === 'HIGH' || inc.severity === 'MEDIUM'));

      return matchesSearch && matchesSeverity;
    });
  }, [incidents, searchQuery, severityFilter]);

  // Memoized filtered alerts
  const filteredAlerts = useMemo(() => {
    return alerts.filter((a) => {
      const q = searchQuery.toLowerCase().trim();
      return (
        !q ||
        a.message.toLowerCase().includes(q) ||
        (a.camera_name && a.camera_name.toLowerCase().includes(q))
      );
    });
  }, [alerts, searchQuery]);

  // Summary statistics
  const stats: IncidentSummaryStats = useMemo(() => {
    const openCount = incidents.filter((i) => i.status !== 'RESOLVED').length;
    const critCount = incidents.filter((i) => i.status !== 'RESOLVED' && i.severity === 'CRITICAL').length;
    const warnCount = incidents.filter((i) => i.status !== 'RESOLVED' && i.severity !== 'CRITICAL').length;
    const unreadCount = alerts.filter((a) => !a.is_read).length;

    return {
      open_incidents: openCount,
      critical_incidents: critCount,
      warning_incidents: warnCount,
      unread_alerts: unreadCount,
      sound_enabled: soundEnabled,
    };
  }, [incidents, alerts, soundEnabled]);

  return {
    incidents,
    alerts,
    escalations,
    filteredIncidents,
    filteredAlerts,
    stats,
    loading,
    error,
    activeTab,
    setActiveTab,
    severityFilter,
    setSeverityFilter,
    searchQuery,
    setSearchQuery,
    soundEnabled,
    toggleSound,
    playAlertChime,
    handleAcknowledge,
    handleMarkAlertRead,
    handleMarkAllRead,
    refetch: () => fetchData(),
  };
}
