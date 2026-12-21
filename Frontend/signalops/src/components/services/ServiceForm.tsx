import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { AlertCircle } from 'lucide-react';
import { useServices } from '@/src/context/ServicesContext';
import { composeHealthCheckUrl } from '@/src/lib/formatters';
import {
  SERVICE_ENVIRONMENT_LABELS,
  SERVICE_ENVIRONMENT_OPTIONS,
  ServiceRegistrationError,
  type Service,
} from '@/src/types/service';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Select } from '@/src/components/ui/Select';
import { Textarea } from '@/src/components/ui/Textarea';

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      Boolean(parsed.hostname) &&
      !value.includes(' ')
    );
  } catch {
    return false;
  }
}

function buildServiceSchema(isServiceNameTaken: (name: string) => boolean) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, 'Service name is required.')
      .min(2, 'Service name must be at least 2 characters.')
      .max(64, 'Service name must be 64 characters or fewer.')
      .regex(
        /^[a-zA-Z0-9][a-zA-Z0-9._\-\s]*$/,
        'Start with a letter or number and use only letters, numbers, spaces, dots, hyphens, or underscores.'
      )
      .refine((val) => !isServiceNameTaken(val), {
        message: 'A service with this name is already registered.',
      }),
    description: z
      .string()
      .max(280, 'Description must be 280 characters or fewer.')
      .optional(),
    baseUrl: z
      .string()
      .trim()
      .min(1, 'Base URL is required.')
      .refine(isValidHttpUrl, {
        message: 'Enter a valid URL starting with http:// or https://.',
      }),
    environment: z.enum(['DEVELOPMENT', 'STAGING', 'PRODUCTION'], {
      required_error: 'Select a deployment environment.',
    }),
    healthCheckEndpoint: z
      .string()
      .trim()
      .min(1, 'Health check endpoint is required.')
      .refine((val) => val.startsWith('/'), {
        message: 'Health check endpoint must start with "/".',
      })
      .refine((val) => !/\s/.test(val), {
        message: 'Health check endpoint cannot contain spaces.',
      })
      .refine((val) => /^\/[a-zA-Z0-9._\-/?=&%]+$|^\/$/.test(val), {
        message: 'Enter a valid endpoint path (for example, /actuator/health).',
      }),
    owner: z
      .string()
      .trim()
      .min(1, 'Owner or team is required.')
      .min(2, 'Owner or team must be at least 2 characters.')
      .max(64, 'Owner or team must be 64 characters or fewer.'),
  });
}

type ServiceFormValues = z.infer<ReturnType<typeof buildServiceSchema>>;

interface ServiceFormProps {
  onSuccess: (created: Service) => void;
  onCancel: () => void;
  onSubmittingChange?: (isSubmitting: boolean) => void;
}

export function ServiceForm({
  onSuccess,
  onCancel,
  onSubmittingChange,
}: ServiceFormProps) {
  const { addService, isServiceNameTaken } = useServices();

  const schema = useMemo(
    () => buildServiceSchema(isServiceNameTaken),
    [isServiceNameTaken]
  );

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      description: '',
      baseUrl: '',
      environment: 'PRODUCTION',
      healthCheckEndpoint: '/actuator/health',
      owner: '',
    },
  });

  useEffect(() => {
    setFocus('name');
  }, [setFocus]);

  useEffect(() => {
    onSubmittingChange?.(isSubmitting);
  }, [isSubmitting, onSubmittingChange]);

  const watchedBaseUrl = watch('baseUrl');
  const watchedEndpoint = watch('healthCheckEndpoint');
  const watchedDescription = watch('description') || '';

  const previewUrl = useMemo(() => {
    const trimmedBase = watchedBaseUrl?.trim() || '';
    if (!trimmedBase || !isValidHttpUrl(trimmedBase)) return '';
    return composeHealthCheckUrl(trimmedBase, watchedEndpoint || '');
  }, [watchedBaseUrl, watchedEndpoint]);

  const onSubmit = async (values: ServiceFormValues) => {
    try {
      const created = await addService({
        name: values.name.trim(),
        description: values.description?.trim() || undefined,
        baseUrl: values.baseUrl.trim(),
        environment: values.environment,
        healthCheckEndpoint: values.healthCheckEndpoint.trim(),
        owner: values.owner.trim(),
      });

      toast.success('Service registered', {
        description: `${created.name} added to ${SERVICE_ENVIRONMENT_LABELS[created.environment]}.`,
      });

      reset();
      onSuccess(created);
    } catch (err) {
      if (err instanceof ServiceRegistrationError) {
        if (err.field) {
          setError(err.field, { type: 'manual', message: err.message });
        }
        toast.error('Registration failed', {
          description: err.message,
        });
      } else {
        const message =
          err instanceof Error
            ? err.message
            : 'An unexpected error occurred while registering the service.';
        toast.error('Registration failed', {
          description: message,
        });
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
      aria-busy={isSubmitting}
    >
      {/* Service Name */}
      <div>
        <label
          htmlFor="service-name"
          className="block text-[13px] font-medium text-[#CBD5E1] mb-1.5"
        >
          Service Name <span className="text-[#F87171]" aria-hidden="true">*</span>
        </label>
        <Input
          id="service-name"
          placeholder="e.g. payment-gateway"
          autoComplete="off"
          hasError={Boolean(errors.name)}
          aria-describedby={errors.name ? 'service-name-error' : 'service-name-hint'}
          disabled={isSubmitting}
          {...register('name')}
        />
        {errors.name ? (
          <p
            id="service-name-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.name.message}</span>
          </p>
        ) : (
          <p id="service-name-hint" className="mt-1.5 text-xs text-[#64748B]">
            Must be unique across the service catalog.
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="service-description"
            className="text-[13px] font-medium text-[#CBD5E1]"
          >
            Description <span className="text-[#64748B] font-normal">(optional)</span>
          </label>
          <span className="text-xs font-mono tabular-nums text-[#64748B]">
            {watchedDescription.length}/280
          </span>
        </div>
        <Textarea
          id="service-description"
          placeholder="Briefly describe what this service handles and its critical responsibilities."
          rows={3}
          hasError={Boolean(errors.description)}
          aria-describedby={errors.description ? 'service-description-error' : undefined}
          disabled={isSubmitting}
          {...register('description')}
        />
        {errors.description && (
          <p
            id="service-description-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.description.message}</span>
          </p>
        )}
      </div>

      {/* Base URL */}
      <div>
        <label
          htmlFor="service-base-url"
          className="block text-[13px] font-medium text-[#CBD5E1] mb-1.5"
        >
          Base URL <span className="text-[#F87171]" aria-hidden="true">*</span>
        </label>
        <Input
          id="service-base-url"
          type="url"
          monospace
          placeholder="https://api.internal.signalops.io"
          autoComplete="off"
          hasError={Boolean(errors.baseUrl)}
          aria-describedby={errors.baseUrl ? 'service-base-url-error' : undefined}
          disabled={isSubmitting}
          {...register('baseUrl')}
        />
        {errors.baseUrl && (
          <p
            id="service-base-url-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.baseUrl.message}</span>
          </p>
        )}
      </div>

      {/* Environment + Owner grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="service-environment"
            className="block text-[13px] font-medium text-[#CBD5E1] mb-1.5"
          >
            Environment <span className="text-[#F87171]" aria-hidden="true">*</span>
          </label>
          <Select
            id="service-environment"
            hasError={Boolean(errors.environment)}
            aria-describedby={
              errors.environment ? 'service-environment-error' : undefined
            }
            disabled={isSubmitting}
            {...register('environment')}
          >
            {SERVICE_ENVIRONMENT_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-[#0B101B] text-[#E6ECF5]"
              >
                {option.label}
              </option>
            ))}
          </Select>
          {errors.environment && (
            <p
              id="service-environment-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.environment.message}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="service-owner"
            className="block text-[13px] font-medium text-[#CBD5E1] mb-1.5"
          >
            Owner / Team <span className="text-[#F87171]" aria-hidden="true">*</span>
          </label>
          <Input
            id="service-owner"
            placeholder="e.g. Payments Platform"
            autoComplete="off"
            hasError={Boolean(errors.owner)}
            aria-describedby={errors.owner ? 'service-owner-error' : undefined}
            disabled={isSubmitting}
            {...register('owner')}
          />
          {errors.owner && (
            <p
              id="service-owner-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.owner.message}</span>
            </p>
          )}
        </div>
      </div>

      {/* Health Check Endpoint */}
      <div>
        <label
          htmlFor="service-health-endpoint"
          className="block text-[13px] font-medium text-[#CBD5E1] mb-1.5"
        >
          Health Check Endpoint{' '}
          <span className="text-[#F87171]" aria-hidden="true">*</span>
        </label>
        <Input
          id="service-health-endpoint"
          monospace
          placeholder="/actuator/health"
          autoComplete="off"
          hasError={Boolean(errors.healthCheckEndpoint)}
          aria-describedby={
            errors.healthCheckEndpoint
              ? 'service-health-endpoint-error'
              : 'service-health-endpoint-hint'
          }
          disabled={isSubmitting}
          {...register('healthCheckEndpoint')}
        />
        {errors.healthCheckEndpoint ? (
          <p
            id="service-health-endpoint-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.healthCheckEndpoint.message}</span>
          </p>
        ) : previewUrl ? (
          <p
            id="service-health-endpoint-hint"
            className="mt-1.5 text-xs text-[#64748B] truncate"
          >
            Probe target:{' '}
            <span className="font-mono text-[#93C5FD]">{previewUrl}</span>
          </p>
        ) : (
          <p
            id="service-health-endpoint-hint"
            className="mt-1.5 text-xs text-[#64748B]"
          >
            Relative path polled for readiness and availability (e.g. /healthz).
          </p>
        )}
      </div>

      {/* Form Actions */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-3 border-t border-[#1E293B]">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? 'Registering Service...' : 'Register Service'}
        </Button>
      </div>
    </form>
  );
}
