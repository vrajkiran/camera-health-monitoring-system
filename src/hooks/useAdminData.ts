import { useState, useEffect, useCallback } from 'react';
import { adminService } from '../services/adminService';
import {
  ActivityLogItem,
  CreateUserPayload,
  SystemSettings,
  UserItem,
} from '../types/admin';

export function useAdminData() {
  const [activeTab, setActiveTab] = useState<'users' | 'settings' | 'logs'>('users');
  const [users, setUsers] = useState<UserItem[]>([]);
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [logs, setLogs] = useState<ActivityLogItem[]>([]);

  const [loading, setLoading] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [resetUser, setResetUser] = useState<UserItem | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchUsers = useCallback(async () => {
    try {
      const data = await adminService.getUsers();
      setUsers(data);
    } catch (e: any) {
      console.error('Failed to fetch users:', e);
    }
  }, []);

  const fetchSettings = useCallback(async () => {
    try {
      const data = await adminService.getSettings();
      setSettings(data);
    } catch (e: any) {
      console.error('Failed to fetch settings:', e);
    }
  }, []);

  const fetchLogs = useCallback(async () => {
    try {
      const data = await adminService.getActivityLogs();
      setLogs(data);
    } catch (e: any) {
      console.error('Failed to fetch logs:', e);
    }
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await Promise.allSettled([fetchUsers(), fetchSettings(), fetchLogs()]);
    } catch (e: any) {
      setError(e.message || 'Failed to load administration data.');
    } finally {
      setLoading(false);
    }
  }, [fetchUsers, fetchSettings, fetchLogs]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleCreateUser = async (payload: CreateUserPayload) => {
    try {
      await adminService.createUser(payload);
      showToast(`User "${payload.username}" created successfully!`);
      setIsCreateModalOpen(false);
      await fetchUsers();
      await fetchLogs();
    } catch (e: any) {
      showToast(e.message || 'Failed to create user.', 'error');
      throw e;
    }
  };

  const handleResetPassword = async (newPassword: string) => {
    if (!resetUser) return;
    try {
      await adminService.resetPassword(resetUser.id, newPassword);
      showToast(`Password updated for "${resetUser.username}"!`);
      setResetUser(null);
      await fetchLogs();
    } catch (e: any) {
      showToast(e.message || 'Failed to update password.', 'error');
      throw e;
    }
  };

  const handleSaveSettings = async (updated: Partial<SystemSettings>) => {
    setSavingSettings(true);
    try {
      const res = await adminService.updateSettings(updated);
      setSettings(res.settings || updated as SystemSettings);
      showToast('System configuration saved successfully!');
      await fetchLogs();
    } catch (e: any) {
      showToast(e.message || 'Failed to save settings.', 'error');
    } finally {
      setSavingSettings(false);
    }
  };

  return {
    activeTab,
    setActiveTab,
    users,
    settings,
    logs,
    loading,
    savingSettings,
    error,
    toast,
    isCreateModalOpen,
    setIsCreateModalOpen,
    resetUser,
    setResetUser,
    handleCreateUser,
    handleResetPassword,
    handleSaveSettings,
    refreshUsers: fetchUsers,
    refreshSettings: fetchSettings,
    refreshLogs: fetchLogs,
  };
}
