import { ArrowLeft, Calendar, Check, Copy, Globe, HeartPulse, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { EnvironmentLabel } from '@/src/components/common/EnvironmentLabel';
import { StatusBadge } from '@/src/components/common/StatusBadge';
import type { Service } from '@/src/types/service';
import {
  formatDateTime,
  formatHealthEndpointUrl,
  formatRelativeTime,
} from '@/src/utils/formatters';

interface ServiceDetailsProps {
  service: Service;
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} copied to clipboard`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error(`Unable to copy ${label.toLowerCase()}`);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#243249] bg-[#0B101B] text-slate-400 transition-colors hover:border-[#334155] hover:text-slate-100"
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

/**
 * Read-only Service Details view.
 * Edit and delete actions are intentionally omitted per Sprint 1 Member 2 scope.
 */
export function ServiceDetails({ service }: ServiceDetailsProps) {
  const fullHealthUrl = formatHealthEndpointUrl(
    service.baseUrl,
    service.healthCheckEndpoint
  );

  return (
    <div className="space-y-6">
      {/* Back navigation */}
      <div>
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-slate-400 transition-colors hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Services</span>
        </Link>
      </div>

      {/* Primary header block */}
      <section className="rounded-lg border border-[#1E293B] bg-[#0F1623] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
                {service.name}
              </h1>
              <StatusBadge status={service.status} />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <EnvironmentLabel environment={service.environment} />
              <span aria-hidden="true">·</span>
              <span>{service.owner}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-400">{service.id}</span>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">
              {service.description ||
                'No description was provided when this service was registered.'}
            </p>
          </div>
        </div>
      </section>

      {/* Endpoint & ownership details */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          className="rounded-lg border border-[#1E293B] bg-[#0F1623] p-6 lg:col-span-7"
          aria-labelledby="endpoint-details-heading"
        >
          <h2
            id="endpoint-details-heading"
            className="text-sm font-semibold text-slate-100"
          >
            Service endpoints
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Configured network base URL and health-check probe path
          </p>

          <dl className="mt-5 divide-y divide-[#1E293B]">
            <div className="py-4 first:pt-0">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Globe className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Base URL</span>
              </dt>
              <dd className="mt-1.5 flex items-center justify-between gap-3">
                <code className="min-w-0 break-all font-mono text-[13px] text-slate-100">
                  {service.baseUrl}
                </code>
                <CopyButton value={service.baseUrl} label="Base URL" />
              </dd>
            </div>

            <div className="py-4">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <HeartPulse className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Health-check endpoint</span>
              </dt>
              <dd className="mt-1.5 flex items-center justify-between gap-3">
                <code className="min-w-0 break-all font-mono text-[13px] text-slate-100">
                  {service.healthCheckEndpoint}
                </code>
                <CopyButton
                  value={service.healthCheckEndpoint}
                  label="Health-check endpoint"
                />
              </dd>
            </div>

            <div className="py-4 last:pb-0">
              <dt className="text-xs font-medium text-slate-400">
                Resolved probe target
              </dt>
              <dd className="mt-1.5 flex items-center justify-between gap-3">
                <code className="min-w-0 break-all font-mono text-xs text-slate-300">
                  {fullHealthUrl}
                </code>
                <CopyButton value={fullHealthUrl} label="Full health URL" />
              </dd>
            </div>
          </dl>
        </section>

        <section
          className="rounded-lg border border-[#1E293B] bg-[#0F1623] p-6 lg:col-span-5"
          aria-labelledby="registry-metadata-heading"
        >
          <h2
            id="registry-metadata-heading"
            className="text-sm font-semibold text-slate-100"
          >
            Registry metadata
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Ownership, environment scope, and record timestamps
          </p>

          <dl className="mt-5 divide-y divide-[#1E293B]">
            <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Users className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Owner / Team</span>
              </dt>
              <dd className="text-right text-sm text-slate-100">{service.owner}</dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-xs font-medium text-slate-400">Environment</dt>
              <dd>
                <EnvironmentLabel environment={service.environment} />
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-xs font-medium text-slate-400">Current status</dt>
              <dd>
                <StatusBadge status={service.status} compact />
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-3">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Created date</span>
              </dt>
              <dd className="text-right">
                <div className="font-mono text-xs text-slate-200 tabular-nums">
                  {formatDateTime(service.createdAt)}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {formatRelativeTime(service.createdAt)}
                </div>
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-3 last:pb-0">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Updated date</span>
              </dt>
              <dd className="text-right">
                <div className="font-mono text-xs text-slate-200 tabular-nums">
                  {formatDateTime(service.updatedAt)}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {formatRelativeTime(service.updatedAt)}
                </div>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
