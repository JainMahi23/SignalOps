import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { toast } from 'sonner';
import { MOCK_SERVICES } from '@/src/data/mockServices';
import type { NewServiceInput, Service } from '@/src/types/service';

/**
 * Shared storage key coordinated between Member 1 (Service Registration)
 * and Member 2 (Overview Dashboard & Service Listing).
 */
export const SERVICES_STORAGE_KEY = 'signalops_services_v1';
export const SERVICES_UPDATED_EVENT = 'signalops:services-updated';

interface ServiceContextValue {
  services: Service[];
  isLoading: boolean;
  error: string | null;
  lastSyncedAt: string;
  /**
   * Adds a newly registered service into the shared store and persists to localStorage.
   * Exposed for seamless integration with Member 1's Service Registration module.
   */
  addService: (input: NewServiceInput) => Service;
  /**
   * Re-reads services from localStorage (useful after external updates or manual refresh).
   */
  refreshServices: (options?: { silent?: boolean }) => void;
  /**
   * Looks up a single service by ID from the shared store.
   */
  getServiceById: (id: string) => Service | undefined;
}

const ServiceContext = createContext<ServiceContextValue | undefined>(undefined);

function isValidServiceRecord(item: unknown): item is Service {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  const validEnvs = ['DEVELOPMENT', 'STAGING', 'PRODUCTION'];
  const validStatuses = ['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN'];

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.baseUrl === 'string' &&
    typeof candidate.environment === 'string' &&
    validEnvs.includes(candidate.environment) &&
    typeof candidate.healthCheckEndpoint === 'string' &&
    typeof candidate.owner === 'string' &&
    typeof candidate.status === 'string' &&
    validStatuses.includes(candidate.status) &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

function readServicesFromStorage(): { services: Service[]; error: string | null } {
  try {
    const raw = window.localStorage.getItem(SERVICES_STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(MOCK_SERVICES));
      return { services: MOCK_SERVICES, error: null };
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return {
        services: MOCK_SERVICES,
        error: 'Stored service registry format was invalid. Loaded default catalog.',
      };
    }

    const validServices = parsed.filter(isValidServiceRecord);
    if (parsed.length > 0 && validServices.length === 0) {
      return {
        services: MOCK_SERVICES,
        error: 'Stored service entries could not be parsed. Loaded default catalog.',
      };
    }

    return { services: validServices, error: null };
  } catch {
    return {
      services: MOCK_SERVICES,
      error: 'Unable to access local browser storage. Using in-memory catalog.',
    };
  }
}

export function ServiceProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<Service[]>(() => {
    const result = readServicesFromStorage();
    return result.services;
  });
  const [error, setError] = useState<string | null>(() => {
    return readServicesFromStorage().error;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>(() => new Date().toISOString());

  const syncFromStorage = useCallback((silent = true) => {
    const result = readServicesFromStorage();
    setServices(result.services);
    setError(result.error);
    setLastSyncedAt(new Date().toISOString());

    if (!silent) {
      if (result.error) {
        toast.warning('Registry refreshed with fallback data', {
          description: result.error,
        });
      } else {
        toast.success('Service catalog refreshed', {
          description: `${result.services.length} ${result.services.length === 1 ? 'service' : 'services'} loaded from shared registry.`,
        });
      }
    }
  }, []);

  const refreshServices = useCallback(
    (options?: { silent?: boolean }) => {
      const silent = options?.silent ?? false;
      setIsLoading(true);
      // Brief non-blocking transition so users perceive the refresh feedback cleanly.
      window.setTimeout(() => {
        syncFromStorage(silent);
        setIsLoading(false);
      }, 220);
    },
    [syncFromStorage]
  );

  const addService = useCallback((input: NewServiceInput): Service => {
    const now = new Date().toISOString();
    const generatedId =
      input.id?.trim() ||
      `srv-${input.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')}-${Date.now().toString(36).slice(-4)}`;

    const newService: Service = {
      id: generatedId,
      name: input.name.trim(),
      description: input.description?.trim() || undefined,
      baseUrl: input.baseUrl.trim(),
      environment: input.environment,
      healthCheckEndpoint: input.healthCheckEndpoint.trim(),
      owner: input.owner.trim(),
      status: input.status,
      createdAt: input.createdAt || now,
      updatedAt: input.updatedAt || now,
    };

    setServices((previous) => {
      const next = [newService, ...previous];
      try {
        window.localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent(SERVICES_UPDATED_EVENT, { detail: next }));
      } catch {
        setError('Unable to persist service changes to localStorage.');
      }
      return next;
    });
    setLastSyncedAt(now);
    return newService;
  }, []);

  const getServiceById = useCallback(
    (id: string): Service | undefined => services.find((item) => item.id === id),
    [services]
  );

  // Listen for cross-tab storage updates or Member 1 custom dispatch events.
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === SERVICES_STORAGE_KEY || event.key === null) {
        syncFromStorage(true);
      }
    };

    const handleCustomUpdate = () => {
      syncFromStorage(true);
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(SERVICES_UPDATED_EVENT, handleCustomUpdate);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(SERVICES_UPDATED_EVENT, handleCustomUpdate);
    };
  }, [syncFromStorage]);

  const value = useMemo<ServiceContextValue>(
    () => ({
      services,
      isLoading,
      error,
      lastSyncedAt,
      addService,
      refreshServices,
      getServiceById,
    }),
    [services, isLoading, error, lastSyncedAt, addService, refreshServices, getServiceById]
  );

  return <ServiceContext.Provider value={value}>{children}</ServiceContext.Provider>;
}

export function useServices(): ServiceContextValue {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useServices must be used within a ServiceProvider.');
  }
  return context;
}
