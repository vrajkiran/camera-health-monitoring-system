import React from 'react';
import { useAdminData } from '../hooks/useAdminData';
import { AdminHeader } from '../components/admin/AdminHeader';
import { UserManagementSection } from '../components/admin/UserManagementSection';
import { CreateUserModal } from '../components/admin/CreateUserModal';
import { ResetPasswordModal } from '../components/admin/ResetPasswordModal';
import { SystemSettingsSection } from '../components/admin/SystemSettingsSection';
import { ActivityLogsSection } from '../components/admin/ActivityLogsSection';

export const AdminSettingsPage: React.FC = () => {
  const {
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
    refreshUsers,
    refreshSettings,
    refreshLogs,
  } = useAdminData();

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-fade-in">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg border text-xs font-bold flex items-center gap-2 transition-all ${
            toast.type === 'error'
              ? 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950 dark:text-rose-200 dark:border-rose-800'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {toast.type === 'error' ? 'error' : 'check_circle'}
          </span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header with Navigation Tabs */}
      <AdminHeader
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        userCount={users.length}
        logCount={logs.length}
      />

      {/* Global Error Banner */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">warning</span>
          <span>{error}</span>
        </div>
      )}

      {/* Tab Panels */}
      {activeTab === 'users' && (
        <UserManagementSection
          users={users}
          loading={loading}
          onOpenCreate={() => setIsCreateModalOpen(true)}
          onOpenResetPassword={(u) => setResetUser(u)}
          onRefresh={refreshUsers}
        />
      )}

      {activeTab === 'settings' && (
        <SystemSettingsSection
          settings={settings}
          saving={savingSettings}
          onSave={handleSaveSettings}
          onRefresh={refreshSettings}
        />
      )}

      {activeTab === 'logs' && (
        <ActivityLogsSection
          logs={logs}
          loading={loading}
          onRefresh={refreshLogs}
        />
      )}

      {/* Create User Modal */}
      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateUser}
      />

      {/* Reset Password Modal */}
      <ResetPasswordModal
        user={resetUser}
        onClose={() => setResetUser(null)}
        onSubmit={handleResetPassword}
      />
    </div>
  );
};
