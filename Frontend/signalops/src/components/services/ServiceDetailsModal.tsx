import { useState } from 'react';
import { Copy, Check, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '@/src/components/ui/Modal';
import { Button } from '@/src/components/ui/Button';
import { EnvironmentLabel, StatusBadge } from '@/src/components/ui/StatusBadge';
import { composeHealthCheckUrl, formatDateTime } from '@/src/lib/formatters';
import type { Service } from '@/src/types/service';

interface ServiceDetailsModalProps {
  service: Service | null;
  onClose: () => void;
  onDelete: (id: string) => Promise<void>;
}

export function ServiceDetailsModal({
  service,
  onClose,
  onDelete,
}: ServiceDetailsModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!service) return null;

  const probeUrl = composeHealthCheckUrl(
    service.baseUrl,
    service.healthCheckEndpoint
  );

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast.success('Copied to clipboard', { description: label });
      window.setTimeout(() => setCopiedField(null), 1600);
    } catch {
      toast.error('Copy failed', {
        description: 'Browser clipboard access was denied.',
      });
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(service.id);
      toast.success('Service removed', {
        description: `${service.name} has been removed from local catalog.`,
      });
      setIsConfirmingDelete(false);
      onClose();
    } catch (err) {
      toast.error('Removal failed', {
        description:
          err instanceof Error ? err.message : 'Unable to remove this service.',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    if (isDeleting) return;
    setIsConfirmingDelete(false);
    onClose();
  };

  return (
    <Modal
      isOpen={Boolean(service)}
      onClose={handleClose}
      preventClose={isDeleting}
      title={service.name}
      description={service.description || 'No description provided.'}
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-5">
        {/* Status & Metadata summary row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-4 border-b border-[#1E293B]">
          <StatusBadge status={service.status} />
          <span className="text-[#334155]" aria-hidden="true">·</span>
          <EnvironmentLabel environment={service.environment} />
          <span className="text-[#334155]" aria-hidden="true">·</span>
          <span className="text-xs text-[#94A3B8]">{service.owner}</span>
        </div>

        {/* Key-value specification list */}
        <dl className="space-y-3.5 text-sm">
          <div>
            <dt className="text-xs text-[#64748B] mb-1">Base URL</dt>
            <dd className="flex items-center justify-between gap-2 rounded-md border border-[#1E293B] bg-[#0B101B] px-3 py-2">
              <span className="font-mono text-[13px] text-[#E6ECF5] truncate">
                {service.baseUrl}
              </span>
              <button
                type="button"
                onClick={() => handleCopy('Base URL', service.baseUrl)}
                aria-label="Copy Base URL"
                className="text-[#64748B] hover:text-[#E6ECF5] transition-colors shrink-0 cursor-pointer"
              >
                {copiedField === 'Base URL' ? (
                  <Check className="h-4 w-4 text-[#4ADE80]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[#64748B] mb-1">Health Check Target</dt>
            <dd className="flex items-center justify-between gap-2 rounded-md border border-[#1E293B] bg-[#0B101B] px-3 py-2">
              <span className="font-mono text-[13px] text-[#93C5FD] truncate">
                {probeUrl}
              </span>
              <button
                type="button"
                onClick={() => handleCopy('Health Check URL', probeUrl)}
                aria-label="Copy Health Check URL"
                className="text-[#64748B] hover:text-[#E6ECF5] transition-colors shrink-0 cursor-pointer"
              >
                {copiedField === 'Health Check URL' ? (
                  <Check className="h-4 w-4 text-[#4ADE80]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </dd>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <dt className="text-xs text-[#64748B]">Service ID</dt>
              <dd className="mt-1 font-mono text-xs text-[#94A3B8] truncate">
                {service.id}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Owner / Team</dt>
              <dd className="mt-1 text-xs text-[#E6ECF5]">{service.owner}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Registered</dt>
              <dd className="mt-1 font-mono text-xs tabular-nums text-[#94A3B8]">
                {formatDateTime(service.createdAt)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Last Updated</dt>
              <dd className="mt-1 font-mono text-xs tabular-nums text-[#94A3B8]">
                {formatDateTime(service.updatedAt)}
              </dd>
            </div>
          </div>
        </dl>

        {/* Actions */}
        <div className="pt-4 border-t border-[#1E293B]">
          {isConfirmingDelete ? (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-xs text-[#FCA5A5]">
                Remove <span className="font-semibold">{service.name}</span> from this workspace?
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsConfirmingDelete(false)}
                  disabled={isDeleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  isLoading={isDeleting}
                  onClick={handleDelete}
                >
                  Confirm Remove
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => setIsConfirmingDelete(true)}
                className="text-[#94A3B8] hover:text-[#FCA5A5]"
              >
                Remove Service
              </Button>
              <Button variant="secondary" size="sm" onClick={handleClose}>
                Close
              </Button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
