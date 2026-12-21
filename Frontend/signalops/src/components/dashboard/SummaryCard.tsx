import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SummaryCardProps {
  label: string;
  value: number;
  detail: string;
  icon: LucideIcon;
  tone?: 'default' | 'healthy' | 'degraded' | 'unhealthy' | 'unknown';
  to?: string;
}

const TONE_ICON_STYLES: Record<NonNullable<SummaryCardProps['tone']>, string> = {
  default: 'text-blue-400',
  healthy: 'text-emerald-400',
  degraded: 'text-amber-400',
  unhealthy: 'text-red-400',
  unknown: 'text-slate-400',
};

const TONE_VALUE_STYLES: Record<NonNullable<SummaryCardProps['tone']>, string> = {
  default: 'text-slate-100',
  healthy: 'text-emerald-300',
  degraded: 'text-amber-300',
  unhealthy: 'text-red-300',
  unknown: 'text-slate-200',
};

export function SummaryCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = 'default',
  to,
}: SummaryCardProps) {
  const content = (
    <div className="flex h-full flex-col justify-between rounded-lg border border-[#1E293B] bg-[#0F1623] p-5 transition-colors hover:border-[#2E3F5C]">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] font-medium text-slate-400">{label}</span>
        <Icon className={`h-4 w-4 shrink-0 ${TONE_ICON_STYLES[tone]}`} aria-hidden="true" />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span
          className={`font-mono text-3xl font-semibold tracking-tight tabular-nums ${TONE_VALUE_STYLES[tone]}`}
        >
          {value}
        </span>
      </div>
      <p className="mt-2 truncate text-xs text-slate-400">{detail}</p>
    </div>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        {content}
      </Link>
    );
  }

  return content;
}
