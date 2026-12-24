import type { ServiceEnvironment } from '@/src/types/service';
import { formatEnvironmentLabel } from '@/src/utils/formatters';

interface EnvironmentLabelProps {
  environment: ServiceEnvironment;
}

const ENV_TEXT_CLASS: Record<ServiceEnvironment, string> = {
  PRODUCTION: 'text-slate-100',
  STAGING: 'text-blue-300',
  DEVELOPMENT: 'text-slate-400',
};

/**
 * Unboxed typographic environment indicator following clean zero-pill metadata rules.
 */
export function EnvironmentLabel({ environment }: EnvironmentLabelProps) {
  return (
    <span
      className={`whitespace-nowrap text-xs font-medium tracking-wide ${
        ENV_TEXT_CLASS[environment] ?? 'text-slate-300'
      }`}
    >
      {formatEnvironmentLabel(environment)}
    </span>
  );
}
