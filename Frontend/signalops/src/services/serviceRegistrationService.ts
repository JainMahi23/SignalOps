import { mockServices } from '@/src/data/mockServices';
import { normalizeBaseUrl, normalizeEndpoint } from '@/src/lib/formatters';
import type { CreateServicePayload, Service } from '@/src/types/service';
import { ServiceRegistrationError } from '@/src/types/service';

/**
 * Storage key for Sprint 1 frontend mock persistence.
 * Replace mock implementations below with `apiClient` calls once the
 * Spring Boot backend is deployed at VITE_API_BASE_URL.
 *
 * Example future migration:
 *   import { apiClient } from '@/src/lib/apiClient';
 *   export async function getServices(): Promise<Service[]> {
 *     const { data } = await apiClient.get<Service[]>('/services');
 *     return data;
 *   }
 */
const STORAGE_KEY = 'signalops_services_v1';

const MOCK_READ_DELAY_MS = 280;
const MOCK_WRITE_DELAY_MS = 520;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function generateServiceId(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
  const suffix =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `svc-${slug || 'node'}-${suffix}`;
}

function readStoredServices(): Service[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mockServices));
      return [...mockServices];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      throw new Error('Stored service payload is not an array.');
    }
    return parsed as Service[];
  } catch {
    // Recover gracefully if localStorage is unavailable or corrupted
    return [...mockServices];
  }
}

function writeStoredServices(services: Service[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
  } catch {
    throw new ServiceRegistrationError(
      'Unable to persist changes to local browser storage.',
      'STORAGE_ERROR'
    );
  }
}

export async function getServices(): Promise<Service[]> {
  await delay(MOCK_READ_DELAY_MS);
  const services = readStoredServices();
  // Return newest updated first while keeping deterministic order
  return [...services].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );
}

export async function registerService(
  payload: CreateServicePayload
): Promise<Service> {
  await delay(MOCK_WRITE_DELAY_MS);

  const normalizedName = payload.name.trim();
  const normalizedOwner = payload.owner.trim();
  const normalizedDesc = payload.description?.trim() || undefined;
  const baseUrl = normalizeBaseUrl(payload.baseUrl);
  const healthCheckEndpoint = normalizeEndpoint(payload.healthCheckEndpoint);

  if (!normalizedName || !baseUrl || !healthCheckEndpoint || !normalizedOwner) {
    throw new ServiceRegistrationError(
      'Please complete all required fields before registering the service.',
      'VALIDATION_ERROR'
    );
  }

  const existing = readStoredServices();
  const duplicate = existing.find(
    (svc) => svc.name.trim().toLowerCase() === normalizedName.toLowerCase()
  );

  if (duplicate) {
    throw new ServiceRegistrationError(
      `A service named "${duplicate.name}" is already registered.`,
      'DUPLICATE_NAME',
      'name'
    );
  }

  const now = new Date().toISOString();
  const newService: Service = {
    id: generateServiceId(normalizedName),
    name: normalizedName,
    description: normalizedDesc,
    baseUrl,
    environment: payload.environment,
    healthCheckEndpoint,
    owner: normalizedOwner,
    status: 'UNKNOWN',
    createdAt: now,
    updatedAt: now,
  };

  const next = [newService, ...existing];
  writeStoredServices(next);
  return newService;
}

export async function deleteService(id: string): Promise<void> {
  await delay(240);
  const existing = readStoredServices();
  const exists = existing.some((svc) => svc.id === id);

  if (!exists) {
    throw new ServiceRegistrationError(
      'The selected service could not be found.',
      'NOT_FOUND'
    );
  }

  const next = existing.filter((svc) => svc.id !== id);
  writeStoredServices(next);
}

export async function resetMockServices(): Promise<Service[]> {
  await delay(260);
  const seeded = [...mockServices];
  writeStoredServices(seeded);
  return [...seeded].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );
}
