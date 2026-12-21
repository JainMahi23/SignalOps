export type ServiceEnvironment = 'DEVELOPMENT' | 'STAGING' | 'PRODUCTION';

export type ServiceStatus = 'HEALTHY' | 'DEGRADED' | 'UNHEALTHY' | 'UNKNOWN';

/**
 * Shared Service entity aligned with Member 2 (Overview & Service Listing)
 * and future Spring Boot API DTO contract.
 */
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

export interface CreateServicePayload {
  name: string;
  description?: string;
  baseUrl: string;
  environment: ServiceEnvironment;
  healthCheckEndpoint: string;
  owner: string;
}

export const SERVICE_ENVIRONMENT_OPTIONS: ReadonlyArray<{
  value: ServiceEnvironment;
  label: string;
}> = [
  { value: 'DEVELOPMENT', label: 'Development' },
  { value: 'STAGING', label: 'Staging' },
  { value: 'PRODUCTION', label: 'Production' },
];

export const SERVICE_STATUS_LABELS: Record<ServiceStatus, string> = {
  HEALTHY: 'Healthy',
  DEGRADED: 'Degraded',
  UNHEALTHY: 'Unhealthy',
  UNKNOWN: 'Unknown',
};

export const SERVICE_ENVIRONMENT_LABELS: Record<ServiceEnvironment, string> = {
  DEVELOPMENT: 'Development',
  STAGING: 'Staging',
  PRODUCTION: 'Production',
};

export type ServiceErrorCode =
  | 'DUPLICATE_NAME'
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'STORAGE_ERROR'
  | 'UNKNOWN_ERROR';

export class ServiceRegistrationError extends Error {
  public readonly code: ServiceErrorCode;
  public readonly field?: keyof CreateServicePayload;

  constructor(
    message: string,
    code: ServiceErrorCode = 'UNKNOWN_ERROR',
    field?: keyof CreateServicePayload
  ) {
    super(message);
    this.name = 'ServiceRegistrationError';
    this.code = code;
    this.field = field;
  }
}
