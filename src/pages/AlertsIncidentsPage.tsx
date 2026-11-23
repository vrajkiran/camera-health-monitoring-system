import React from 'react';
import { useIncidentsData } from '../hooks/useIncidentsData';
import { SimpleSummaryRow } from '../components/incidents/SimpleSummaryRow';
import { SimpleSegmentTabs } from '../components/incidents/SimpleSegmentTabs';
import { SimpleIncidentCard } from '../components/incidents/SimpleIncidentCard';
import { SimpleAlertsList } from '../components/incidents/SimpleAlertsList';
import { IncidentEmptyState } from '../components/incidents/IncidentEmptyState';

export const AlertsIncidentsPage: React.FC = () => {
  const {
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
    toggleSound,
    handleAcknowledge,
    handleMarkAlertRead,
    handleMarkAllRead,
    refetch,
  } = useIncidentsData();

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span className="material-symbols-outlined text-rose-600 dark:text-rose-400 text-[28px]">
              crisis_alert
            </span>
            Incidents & Alerts Center
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time incident triage, automated alerts, and technician escalation tracker for UCEK campus.
          </p>
        </div>

        <button
          type="button"
          onClick={refetch}
          disabled={loading}
          className="self-start sm:self-auto p-2 bg-white dark:bg-[#11192b] border border-slate-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-colors"
          title="Refresh Incidents"
        >
          <span className={`material-symbols-outlined text-[20px] ${loading ? 'animate-spin' : ''}`}>
            refresh
          </span>
        </button>
      </div>

      {/* Top 3 Simple Summary KPI Cards */}
      <SimpleSummaryRow
        stats={stats}
        onToggleSound={toggleSound}
        onSelectTab={setActiveTab}
      />

      {/* Segment Tab Toggle & Filters */}
      <SimpleSegmentTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        incidentsCount={stats.open_incidents}
        alertsCount={stats.unread_alerts}
        severityFilter={severityFilter}
        onSeverityFilterChange={setSeverityFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Content Area */}
      {loading && filteredIncidents.length === 0 && filteredAlerts.length === 0 ? (
        <div className="p-16 text-center bg-white dark:bg-[#11192b] rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Syncing surveillance incident telemetry...
          </p>
        </div>
      ) : activeTab === 'INCIDENTS' ? (
        <div className="space-y-4">
          {filteredIncidents.length === 0 ? (
            <IncidentEmptyState
              searchQuery={searchQuery}
              onReset={() => {
                setSearchQuery('');
                setSeverityFilter('ALL');
              }}
            />
          ) : (
            filteredIncidents.map((incident) => (
              <SimpleIncidentCard
                key={incident.id}
                incident={incident}
                onAcknowledge={handleAcknowledge}
              />
            ))
          )}
        </div>
      ) : (
        <SimpleAlertsList
          alerts={filteredAlerts}
          onMarkRead={handleMarkAlertRead}
          onMarkAllRead={handleMarkAllRead}
        />
      )}
    </div>
  );
};
