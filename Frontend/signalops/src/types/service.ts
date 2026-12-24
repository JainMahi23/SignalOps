/**
 * Shared Service domain types for SIGNALOPS (Sprint 1).
 * Shared between Member 1 (Service Registration) and Member 2 (Overview & Service Listing).
 */

export type ServiceEnvironment = 'DEVELOPMENT' | 'STAGING' | 'PRODUCTION';

export type ServiceStatus = 'HEALTHY' | 'DEGRADED' | 'UNHEALTHY' | 'UNKNOWN';

export interface Service {
  id: string;
  name: string;
  description?: string;
  baseUrl: string;
  environment: ServiceEnvironment;
  healthCheckEndpoint: string;
  owner: string;
  status: ServiceStatus;
  createdAt: string;
  updatedAt: string;
}

export type NewServiceInput = Omit<Service, 'id' | 'createdAt' | 'updatedAt'> & {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
};

export interface DashboardSummary {
  total: number;
  healthy: number;
  degraded: number;
  unhealthy: number;
  unknown: number;
  byEnvironment: Record<ServiceEnvironment, number>;
}

export interface StatusChartDatum {
  status: ServiceStatus;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export type ActivityType = 'REGISTERED' | 'UPDATED';

export interface ActivityEvent {
  id: string;
  serviceId: string;
  serviceName: string;
  environment: ServiceEnvironment;
  status: ServiceStatus;
  owner: string;
  type: ActivityType;
  timestamp: string;
  message: string;
}

export type ServiceSortField = 'name' | 'createdAt';
export type SortDirection = 'asc' | 'desc';

export interface ServiceFilterState {
  searchQuery: string;
  environment: ServiceEnvironment | 'ALL';
  status: ServiceStatus | 'ALL';
  sortField: ServiceSortField;
  sortDirection: SortDirection;
}
