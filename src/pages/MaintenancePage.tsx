import React from 'react';
import { useMaintenanceData } from '../hooks/useMaintenanceData';
import { SimpleMaintenanceHeader } from '../components/maintenance/SimpleMaintenanceHeader';
import { ActiveMaintenanceCard } from '../components/maintenance/ActiveMaintenanceCard';
import { UpcomingMaintenanceCard } from '../components/maintenance/UpcomingMaintenanceCard';
import { NewMaintenanceModal } from '../components/maintenance/NewMaintenanceModal';
import { MaintenanceEmptyState } from '../components/maintenance/MaintenanceEmptyState';

export const MaintenancePage: React.FC = () => {
  const {
    activeSessions,
    scheduledSessions,
    summary,
    loading,
    error,
    isModalOpen,
    openModal,
    closeModal,
    handleComplete,
    handleCancel,
    handleCreate,
    calculateRemaining,
  } = useMaintenanceData();

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Simple Header with Status Pills and Action */}
      <SimpleMaintenanceHeader
        summary={summary}
        onNewMaintenance={openModal}
      />

      {/* Main Content Area */}
      {loading && activeSessions.length === 0 ? (
        <div className="p-16 text-center bg-white dark:bg-[#11192b] rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Checking active maintenance bypass windows...
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Active Maintenance Section */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Active Maintenance Windows ({activeSessions.length})</span>
            </h2>

            {activeSessions.length === 0 ? (
              <MaintenanceEmptyState />
            ) : (
              <div className="space-y-3 max-h-[460px] overflow-y-auto custom-scrollbar pr-1">
                {activeSessions.map((session) => (
                  <ActiveMaintenanceCard
                    key={session.id}
                    session={session}
                    remainingText={calculateRemaining(session.expected_end_time)}
                    onComplete={handleComplete}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Scheduled Section (if any) */}
          {scheduledSessions.length > 0 && (
            <div className="space-y-3 pt-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span>Upcoming Scheduled ({scheduledSessions.length})</span>
              </h2>

              <div className="space-y-2">
                {scheduledSessions.map((session) => (
                  <UpcomingMaintenanceCard
                    key={session.id}
                    session={session}
                    onCancel={handleCancel}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Schedule New Maintenance Modal */}
      <NewMaintenanceModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleCreate}
      />
    </div>
  );
};
