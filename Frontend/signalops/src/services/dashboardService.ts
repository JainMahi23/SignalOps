import { API_BASE_URL, apiClient } from '@/src/services/apiClient';
import type {
  ActivityEvent,
  DashboardSummary,
  Service,
  StatusChartDatum,
} from '@/src/types/service';

export const STATUS_META = {
  HEALTHY: {
    label: 'Healthy',
    color: '#22c55e',
    description: 'Operating normally',
  },
  DEGRADED: {
    label: 'Degraded',
    color: '#f59e0b',
    description: 'Experiencing reduced performance',
  },
  UNHEALTHY: {
    label: 'Unhealthy',
    color: '#ef4444',
    description: 'Failing health checks',
  },
  UNKNOWN: {
    label: 'Unknown',
    color: '#64748b',
    description: 'Status not yet reported',
  },
} as const;

/**
 * Dynamically computes summary statistics from the shared service store.
 */
export function computeDashboardSummary(services: Service[]): DashboardSummary {
  const summary: DashboardSummary = {
    total: services.length,
    healthy: 0,
    degraded: 0,
    unhealthy: 0,
    unknown: 0,
    byEnvironment: {
      PRODUCTION: 0,
      STAGING: 0,
      DEVELOPMENT: 0,
    },
  };

  for (const service of services) {
    switch (service.status) {
      case 'HEALTHY':
        summary.healthy += 1;
        break;
      case 'DEGRADED':
        summary.degraded += 1;
        break;
      case 'UNHEALTHY':
        summary.unhealthy += 1;
        break;
      case 'UNKNOWN':
      default:
        summary.unknown += 1;
        break;
    }

    if (service.environment in summary.byEnvironment) {
      summary.byEnvironment[service.environment] += 1;
    }
  }

  return summary;
}

/**
 * Prepares status distribution series for Recharts visualizations.
 */
export function buildStatusChartData(services: Service[]): StatusChartDatum[] {
  const summary = computeDashboardSummary(services);
  const total = summary.total || 1;

  const entries: Array<{ status: keyof typeof STATUS_META; count: number }> = [
    { status: 'HEALTHY', count: summary.healthy },
    { status: 'DEGRADED', count: summary.degraded },
    { status: 'UNHEALTHY', count: summary.unhealthy },
    { status: 'UNKNOWN', count: summary.unknown },
  ];

  return entries.map(({ status, count }) => ({
    status,
    label: STATUS_META[status].label,
    count,
    percentage: summary.total === 0 ? 0 : Math.round((count / total) * 100),
    color: STATUS_META[status].color,
  }));
}

/**
 * Derives chronological recent service registration and update activity
 * purely from the shared service timestamps (no separate mock array).
 */
export function deriveRecentActivity(services: Service[], limit = 8): ActivityEvent[] {
  const events: ActivityEvent[] = [];

  for (const service of services) {
    const createdMs = Date.parse(service.createdAt);
    const updatedMs = Date.parse(service.updatedAt);

    if (!Number.isNaN(createdMs)) {
      events.push({
        id: `${service.id}-registered`,
        serviceId: service.id,
        serviceName: service.name,
        environment: service.environment,
        status: service.status,
        owner: service.owner,
        type: 'REGISTERED',
        timestamp: service.createdAt,
        message: `Registered in ${service.environment.toLowerCase()} by ${service.owner}`,
      });
    }

    // Only emit an update event if updatedAt is meaningfully after createdAt (> 1 minute).
    if (!Number.isNaN(updatedMs) && (Number.isNaN(createdMs) || updatedMs - createdMs > 60_000)) {
      events.push({
        id: `${service.id}-updated`,
        serviceId: service.id,
        serviceName: service.name,
        environment: service.environment,
        status: service.status,
        owner: service.owner,
        type: 'UPDATED',
        timestamp: service.updatedAt,
        message: `Metadata updated · current status ${STATUS_META[service.status].label}`,
      });
    }
  }

  return events
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
    .slice(0, limit);
}

/**
 * Future Sprint API contract stub for fetching dashboard summary from Spring Boot.
 * Not invoked during Sprint 1.
 */
export async function fetchDashboardSummaryFromApi(): Promise<DashboardSummary> {
  const response = await apiClient.get<DashboardSummary>('/dashboard/summary');
  return response.data;
}

export const DASHBOARD_API_ENDPOINT = `${API_BASE_URL}/dashboard/summary`;
