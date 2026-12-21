import { AlertTriangle, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { ServiceStatus } from '@/src/types/service';

interface StatusBadgeProps {
  status: ServiceStatus;
  compact?: boolean;
}

const STATUS_CONFIG: Record<
  ServiceStatus,
  {
    label: string;
    icon: typeof CheckCircle2;
    textClass: string;
    iconClass: string;
    containerClass: string;
  }
> = {
  HEALTHY: {
    label: 'Healthy',
    icon: CheckCircle2,
    textClass: 'text-emerald-300',
    iconClass: 'text-emerald-400',
    containerClass: 'bg-emerald-500/10 border-emerald-500/20',
  },
  DEGRADED: {
    label: 'Degraded',
    icon: AlertTriangle,
    textClass: 'text-amber-300',
    iconClass: 'text-amber-400',
    containerClass: 'bg-amber-500/10 border-amber-500/20',
  },
  UNHEALTHY: {
    label: 'Unhealthy',
    icon: XCircle,
    textClass: 'text-red-300',
    iconClass: 'text-red-400',
    containerClass: 'bg-red-500/10 border-red-500/20',
  },
  UNKNOWN: {
    label: 'Unknown',
    icon: HelpCircle,
    textClass: 'text-slate-300',
    iconClass: 'text-slate-400',
    containerClass: 'bg-slate-500/10 border-slate-500/25',
  },
};

/**
 * Shared accessible StatusBadge for SIGNALOPS.
 * Pairs explicit text labels with distinct icons so state is never signaled by color alone.
 */
export function StatusBadge({ status, compact = false }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.UNKNOWN;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded border font-medium ${
        config.containerClass
      } ${config.textClass} ${compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2 py-0.5 text-xs'}`}
      aria-label={`Status: ${config.label}`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${config.iconClass}`} aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}
