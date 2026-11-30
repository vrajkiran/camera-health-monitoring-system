import { apiRequest } from './api';
import {
  ActivityLogItem,
  CreateUserPayload,
  SystemSettings,
  UserItem,
} from '../types/admin';

/**
 * Service handling User & Role Management, System Settings, and Activity Audit Logs.
 * Resolves ISSUE-07 (User Management UI) and provides Settings and Audit Trails.
 */
export const adminService = {
  // --- User Management (ISSUE-07) ---
  async getUsers(): Promise<UserItem[]> {
    return apiRequest<UserItem[]>('/api/users');
  },

  async createUser(payload: CreateUserPayload): Promise<{ ok: boolean; user: UserItem }> {
    return apiRequest<{ ok: boolean; user: UserItem }>('/api/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async resetPassword(userId: number, newPassword: string): Promise<{ ok: boolean }> {
    return apiRequest<{ ok: boolean }>(`/api/users/${userId}/password`, {
      method: 'PUT',
      body: JSON.stringify({ new_password: newPassword }),
    });
  },

  // --- System Configuration (ISSUE-04, ISSUE-11) ---
  async getSettings(): Promise<SystemSettings> {
    return apiRequest<SystemSettings>('/api/settings');
  },

  async updateSettings(settings: Partial<SystemSettings>): Promise<{ ok: boolean; settings: SystemSettings }> {
    return apiRequest<{ ok: boolean; settings: SystemSettings }>('/api/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  },

  // --- Audit & Activity Logs (ISSUE-21) ---
  async getActivityLogs(): Promise<ActivityLogItem[]> {
    return apiRequest<ActivityLogItem[]>('/api/user-activity');
  },
};
