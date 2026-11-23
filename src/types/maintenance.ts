export type MaintenanceAssetType = 'CAMERA' | 'SWITCH';
export type MaintenanceStatus = 'ACTIVE' | 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';

export interface MaintenanceSession {
  id: number;
  asset_type: MaintenanceAssetType;
  asset_id: string | number;
  camera_id?: number;
  switch_id?: string;
  asset_name: string;
  ip_address?: string;
  location?: string;
  technician_name: string;
  maintenance_reason: string;
  start_time?: string;
  expected_end_time: string | null;
  status: MaintenanceStatus;
  notes?: string;
  version?: number;
}

export interface MaintenanceSummary {
  active_count: number;
  scheduled_count: number;
  completed_this_month: number;
}

export interface CreateMaintenancePayload {
  asset_type: MaintenanceAssetType;
  asset_id: string | number;
  technician_name: string;
  maintenance_reason: string;
  expected_end_time: string | null;
  notes?: string;
}
