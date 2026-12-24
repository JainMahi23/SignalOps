import {
  Activity,
  Bell,
  FileText,
  Gauge,
  GitBranch,
  LayoutDashboard,
  Server,
  Settings,
  ShieldAlert,
  Sparkles,
  Waypoints,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
  available: boolean;
  summary: string;
  plannedCapabilities?: string[];
}

export const NAV_ITEMS: ReadonlyArray<NavItem> = [
  {
    id: 'overview',
    label: 'Overview',
    path: '/',
    icon: LayoutDashboard,
    available: true,
    summary: 'Fleet health summary, environment distribution, and recently registered services.',
  },
  {
    id: 'services',
    label: 'Services',
    path: '/services',
    icon: Server,
    available: true,
    summary: 'Register, search, filter, and inspect services monitored by SIGNALOPS.',
  },
  {
    id: 'metrics',
    label: 'Metrics',
    path: '/metrics',
    icon: Activity,
    available: false,
    summary:
      'Time-series telemetry explorer for latency percentiles, request throughput, error rates, and saturation signals across registered services.',
    plannedCapabilities: [
      'Custom PromQL-compatible query builder',
      'RED and USE metric templates per service',
      'Baseline anomaly overlay bands',
    ],
  },
  {
    id: 'logs',
    label: 'Logs',
    path: '/logs',
    icon: FileText,
    available: false,
    summary:
      'Centralized structured log search with field facets, correlation IDs, and instant jump-to-trace context during incident triage.',
    plannedCapabilities: [
      'Structured JSON log indexing and facet filters',
      'Saved search queries and volume histograms',
      'Trace-to-log context linking',
    ],
  },
  {
    id: 'traces',
    label: 'Traces',
    path: '/traces',
    icon: Waypoints,
    available: false,
    summary:
      'End-to-end distributed request tracing with flame graphs and span latency attribution across microservice boundaries.',
    plannedCapabilities: [
      'OpenTelemetry span waterfall visualization',
      'Critical-path bottleneck highlighting',
      'Cross-environment trace comparison',
    ],
  },
  {
    id: 'alerts',
    label: 'Alerts',
    path: '/alerts',
    icon: Bell,
    available: false,
    summary:
      'Threshold and anomaly alert rule management with quiet-window deduplication, routing policies, and escalation schedules.',
    plannedCapabilities: [
      'Multi-condition alert rule definitions',
      'Maintenance window suppression rules',
      'Webhook, email, and paging integrations',
    ],
  },
  {
    id: 'incidents',
    label: 'Incidents',
    path: '/incidents',
    icon: ShieldAlert,
    available: false,
    summary:
      'Coordinated incident timeline workspace for declaring severity, assigning responders, capturing root cause notes, and generating postmortems.',
    plannedCapabilities: [
      'Automated incident correlation timelines',
      'Responder assignment and status updates',
      'Structured blameless postmortem drafts',
    ],
  },
  {
    id: 'dependencies',
    label: 'Dependencies',
    path: '/dependencies',
    icon: GitBranch,
    available: false,
    summary:
      'Interactive service topology graph showing upstream and downstream call edges, blast-radius estimates, and cascading failure paths.',
    plannedCapabilities: [
      'Live service dependency graph derived from spans',
      'Upstream and downstream impact inspection',
      'Health overlay across environments',
    ],
  },
  {
    id: 'ai-sre-copilot',
    label: 'AI SRE Copilot',
    path: '/ai-copilot',
    icon: Sparkles,
    available: false,
    summary:
      'Guided root-cause investigation assistant designed to correlate logs, metrics, and recent deploys when triaging degraded services.',
    plannedCapabilities: [
      'Automated incident summary briefings',
      'Runbook recommendation ranking',
      'Hypothesis generation from telemetry context',
    ],
  },
  {
    id: 'slo-reliability',
    label: 'SLO & Reliability',
    path: '/slo',
    icon: Gauge,
    available: false,
    summary:
      'Service-level objectives, error budget tracking, and multi-window burn-rate alerts to align engineering velocity with reliability targets.',
    plannedCapabilities: [
      'Availability and latency SLI definitions',
      'Rolling 30-day error budget ledger',
      'Fast and slow burn-rate alerting',
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    available: false,
    summary:
      'Workspace configuration for team ownership directories, API keys, retention policies, and Spring Boot backend connectivity.',
    plannedCapabilities: [
      'Organization and team ownership rules',
      'API endpoint and integration tokens',
      'Telemetry retention configuration',
    ],
  },
];

export function getNavItemByPath(pathname: string): NavItem {
  if (pathname === '/') return NAV_ITEMS[0];
  return (
    NAV_ITEMS.find((item) => item.path !== '/' && pathname.startsWith(item.path)) ||
    NAV_ITEMS[0]
  );
}
