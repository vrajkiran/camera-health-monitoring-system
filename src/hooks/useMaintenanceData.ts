import { useState, useEffect, useCallback, useMemo } from 'react';
import { MaintenanceSession, MaintenanceSummary, CreateMaintenancePayload } from '../types/maintenance';
import { maintenanceService } from '../services/maintenanceService';

export function useMaintenanceData() {
  const [sessions, setSessions] = useState<MaintenanceSession[]>([]);
  const [summary, setSummary] = useState<MaintenanceSummary>({
    active_count: 0,
    scheduled_count: 0,
    completed_this_month: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [now, setNow] = useState(Date.now());

  // Update countdown clock every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);

  const fetchData = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const [sessList, summData] = await Promise.all([
        maintenanceService.getSessions(undefined, signal),
        maintenanceService.getSummary(signal),
      ]);

      if (!signal?.aborted) {
        setSessions(sessList);
        setSummary({
          active_count: sessList.filter((s) => s.status === 'ACTIVE').length || summData.active_count,
          scheduled_count: sessList.filter((s) => s.status === 'SCHEDULED').length || summData.scheduled_count,
          completed_this_month: summData.completed_this_month,
        });
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load maintenance data');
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
    }, 15000);

    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, [fetchData]);

  // Complete maintenance and restore monitoring (ISSUE-32)
  const handleComplete = useCallback(async (session: MaintenanceSession) => {
    try {
      await maintenanceService.completeMaintenance(session);
      setSessions((prev) =>
        prev.map((s) => (s.id === session.id ? { ...s, status: 'COMPLETED' } : s))
      );
      setSummary((prev) => ({
        ...prev,
        active_count: Math.max(0, prev.active_count - 1),
        completed_this_month: prev.completed_this_month + 1,
      }));
    } catch (err: any) {
      console.error('Failed to complete maintenance:', err);
    }
  }, []);

  // Cancel upcoming scheduled session
  const handleCancel = useCallback(async (sessionId: number) => {
    try {
      await maintenanceService.cancelScheduledSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      setSummary((prev) => ({
        ...prev,
        scheduled_count: Math.max(0, prev.scheduled_count - 1),
      }));
    } catch (err: any) {
      console.error('Failed to cancel session:', err);
    }
  }, []);

  // Create new maintenance session
  const handleCreate = useCallback(async (payload: CreateMaintenancePayload) => {
    try {
      await maintenanceService.startMaintenance(payload);
      const newSession: MaintenanceSession = {
        id: Date.now(),
        asset_type: payload.asset_type,
        asset_id: payload.asset_id,
        camera_id: payload.asset_type === 'CAMERA' ? Number(payload.asset_id) : undefined,
        switch_id: payload.asset_type === 'SWITCH' ? String(payload.asset_id) : undefined,
        asset_name: `${payload.asset_type === 'CAMERA' ? 'CAM' : 'SW'}-${payload.asset_id}`,
        technician_name: payload.technician_name,
        maintenance_reason: payload.maintenance_reason,
        expected_end_time: payload.expected_end_time,
        status: 'ACTIVE',
        start_time: new Date().toISOString(),
        notes: payload.notes,
      };
      setSessions((prev) => [newSession, ...prev]);
      setSummary((prev) => ({
        ...prev,
        active_count: prev.active_count + 1,
      }));
      setIsModalOpen(false);
    } catch (err: any) {
      console.error('Failed to start maintenance:', err);
    }
  }, []);

  // Format remaining time calculation
  const calculateRemaining = useCallback(
    (endTime: string | null | undefined): string => {
      if (!endTime) return 'No limit';
      const endMs = new Date(endTime).getTime();
      const diffMs = endMs - now;
      if (diffMs <= 0) return 'Window Expired';
      const mins = Math.floor(diffMs / 60000);
      const hrs = Math.floor(mins / 60);
      const remMins = mins % 60;
      if (hrs > 0) {
        return `${hrs}h ${remMins}m left`;
      }
      return `${mins}m left`;
    },
    [now]
  );

  const activeSessions = useMemo(
    () => sessions.filter((s) => s.status === 'ACTIVE'),
    [sessions]
  );

  const scheduledSessions = useMemo(
    () => sessions.filter((s) => s.status === 'SCHEDULED'),
    [sessions]
  );

  return {
    sessions,
    activeSessions,
    scheduledSessions,
    summary,
    loading,
    error,
    isModalOpen,
    openModal: () => setIsModalOpen(true),
    closeModal: () => setIsModalOpen(false),
    handleComplete,
    handleCancel,
    handleCreate,
    calculateRemaining,
    refetch: () => fetchData(),
  };
}
