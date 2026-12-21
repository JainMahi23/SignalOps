import { AlertTriangle, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { ServiceEnvironment, ServiceStatus } from '@/src/types/service';
import {
  SERVICE_ENVIRONMENT_LABELS,
  SERVICE_STATUS_LABELS,
} from '@/src/types/service';

const statusConfig: Record<
  ServiceStatus,
  {
    classes: string;
    Icon: typeof CheckCircle2;
  }
> = {
  HEALTHY: {
    classes: 'text-[#4ADE80] bg-[#16A34A]/12 border-[#16A34A]/30',
    Icon: CheckCircle2,
  },
  DEGRADED: {
    classes: 'text-[#FBBF24] bg-[#D97706]/12 border-[#D97706]/30',
    Icon: AlertTriangle,
  },
  UNHEALTHY: {
    classes: 'text-[#F87171] bg-[#DC2626]/12 border-[#DC2626]/30',
    Icon: XCircle,
  },
  UNKNOWN: {
    classes: 'text-[#94A3B8] bg-[#64748B]/14 border-[#64748B]/30',
    Icon: HelpCircle,
  },
};

interface StatusBadgeProps {
  status: ServiceStatus;
  className?: string;
}

/**
 * Shared semantic status indicator pairing icon + text label (never hue-only).
 * Designed for reuse by Member 2 on Overview and Service Listing views.
 */
export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const { classes, Icon } = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${classes} ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{SERVICE_STATUS_LABELS[status]}</span>
    </span>
  );
}

const envTextClasses: Record<ServiceEnvironment, string> = {
  PRODUCTION: 'text-[#E6ECF5]',
  STAGING: 'text-[#93C5FD]',
  DEVELOPMENT: 'text-[#94A3B8]',
};

interface EnvironmentLabelProps {
  environment: ServiceEnvironment;
  className?: string;
}

/**
 * Clean unboxed typographic label for service deployment environment.
 */
export function EnvironmentLabel({
  environment,
  className = '',
}: EnvironmentLabelProps) {
  return (
    <span
      className={`text-xs font-medium whitespace-nowrap ${envTextClasses[environment]} ${className}`}
    >
      {SERVICE_ENVIRONMENT_LABELS[environment]}
    </span>
  );
}
