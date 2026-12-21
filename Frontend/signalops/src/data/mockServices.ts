import type { Service } from '@/src/types/service';

/**
 * Shared mock service dataset for Sprint 1.
 * Used as the initial seed when localStorage has no saved services.
 * Covers all environments (PRODUCTION, STAGING, DEVELOPMENT) and all statuses
 * (HEALTHY, DEGRADED, UNHEALTHY, UNKNOWN).
 */
export const MOCK_SERVICES: Service[] = [
  {
    id: 'srv-api-gateway',
    name: 'API Gateway',
    description:
      'Primary edge routing gateway handling TLS termination, rate limiting, request authentication, and upstream load balancing across all regional clusters.',
    baseUrl: 'https://gateway.internal.signalops.io',
    environment: 'PRODUCTION',
    healthCheckEndpoint: '/actuator/health/readiness',
    owner: 'Platform Edge Team',
    status: 'HEALTHY',
    createdAt: '2026-10-14T08:30:00.000Z',
    updatedAt: '2026-12-20T18:45:00.000Z',
  },
  {
    id: 'srv-user-service',
    name: 'User Service',
    description:
      'Core identity and profile microservice responsible for user directory records, organization memberships, RBAC policies, and session introspection.',
    baseUrl: 'https://users.internal.signalops.io',
    environment: 'PRODUCTION',
    healthCheckEndpoint: '/api/v1/health',
    owner: 'Identity & Access Team',
    status: 'HEALTHY',
    createdAt: '2026-10-18T11:15:00.000Z',
    updatedAt: '2026-12-19T14:20:00.000Z',
  },
  {
    id: 'srv-order-service',
    name: 'Order Service',
    description:
      'Transactional order orchestration engine coordinating cart checkout, idempotency verification, fulfillment state transitions, and invoice event emission.',
    baseUrl: 'https://orders.staging.signalops.io',
    environment: 'STAGING',
    healthCheckEndpoint: '/actuator/health',
    owner: 'Commerce Core Team',
    status: 'DEGRADED',
    createdAt: '2026-11-02T09:05:00.000Z',
    updatedAt: '2026-12-21T00:12:00.000Z',
  },
  {
    id: 'srv-payment-service',
    name: 'Payment Service',
    description:
      'PCI-scoped payment processing service managing authorization holds, settlement capture, refund workflows, and external PSP webhook reconciliation.',
    baseUrl: 'https://payments.internal.signalops.io',
    environment: 'PRODUCTION',
    healthCheckEndpoint: '/healthz',
    owner: 'FinTech Reliability Team',
    status: 'UNHEALTHY',
    createdAt: '2026-11-09T15:40:00.000Z',
    updatedAt: '2026-12-21T00:48:00.000Z',
  },
  {
    id: 'srv-inventory-service',
    name: 'Inventory Service',
    description:
      'Warehouse stock reservation and availability lookup service backed by distributed cache layers and asynchronous stock adjustment consumers.',
    baseUrl: 'https://inventory.staging.signalops.io',
    environment: 'STAGING',
    healthCheckEndpoint: '/actuator/health/liveness',
    owner: 'Supply Chain Team',
    status: 'HEALTHY',
    createdAt: '2026-11-21T13:20:00.000Z',
    updatedAt: '2026-12-18T10:05:00.000Z',
  },
  {
    id: 'srv-notification-service',
    name: 'Notification Service',
    description:
      'Multi-channel outbound delivery pipeline for email digests, incident escalation SMS alerts, Slack webhook dispatches, and in-app notification feeds.',
    baseUrl: 'http://localhost:8086',
    environment: 'DEVELOPMENT',
    healthCheckEndpoint: '/health/status',
    owner: 'Messaging & Alerts Team',
    status: 'UNKNOWN',
    createdAt: '2026-12-08T16:10:00.000Z',
    updatedAt: '2026-12-08T16:10:00.000Z',
  },
  {
    id: 'srv-analytics-collector',
    name: 'Analytics Collector',
    description:
      'High-throughput event ingestion service normalizing telemetry spans and forwarding batched payloads to downstream observability storage.',
    baseUrl: 'https://collector.dev.signalops.io',
    environment: 'DEVELOPMENT',
    healthCheckEndpoint: '/api/health',
    owner: 'Observability Data Team',
    status: 'DEGRADED',
    createdAt: '2026-12-14T10:00:00.000Z',
    updatedAt: '2026-12-20T22:30:00.000Z',
  },
];
