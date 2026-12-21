/**
 * Consistent date and URL formatting helpers for SIGNALOPS views.
 */

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return 'Invalid date';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

export function formatDateTime(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return 'Invalid date';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
}

export function formatRelativeTime(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return 'Unknown time';
  }

  const diffMs = Date.now() - parsed.getTime();
  const absSeconds = Math.floor(Math.abs(diffMs) / 1000);
  const isFuture = diffMs < 0;

  if (absSeconds < 60) {
    return isFuture ? 'in moments' : 'just now';
  }

  const minutes = Math.floor(absSeconds / 60);
  if (minutes < 60) {
    return isFuture ? `in ${minutes}m` : `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return isFuture ? `in ${hours}h` : `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);
  if (days < 30) {
    return isFuture ? `in ${days}d` : `${days}d ago`;
  }

  return formatShortDate(isoDate);
}

export function formatEnvironmentLabel(env: string): string {
  switch (env) {
    case 'PRODUCTION':
      return 'Production';
    case 'STAGING':
      return 'Staging';
    case 'DEVELOPMENT':
      return 'Development';
    default:
      return env;
  }
}

export function formatHealthEndpointUrl(baseUrl: string, endpoint: string): string {
  const trimmedBase = baseUrl.replace(/\/+$/, '');
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${trimmedBase}${normalizedEndpoint}`;
}
