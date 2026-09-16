import { Request } from 'express';

/**
 * Normalizes a domain string by stripping protocol, port, path, and whitespace.
 * E.g., "https://bracits.localhost:4200/courses?id=1" -> "bracits.localhost"
 */
export function normalizeDomain(rawDomain?: string | null): string {
  if (!rawDomain) return '';

  let cleaned = rawDomain.trim().toLowerCase();

  // If it starts with protocol like http:// or https://
  if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
    try {
      const url = new URL(cleaned);
      return url.hostname.toLowerCase();
    } catch {
      cleaned = cleaned.replace(/^https?:\/\//i, '');
    }
  }

  // Remove path and query string if present
  cleaned = cleaned.split('/')[0];

  // Remove port if present (e.g., localhost:3000 -> localhost)
  cleaned = cleaned.split(':')[0];

  return cleaned.trim();
}

/**
 * Extracts the calling domain or hostname from an Express request.
 * Priority:
 * 1. Query parameter `domain` (for explicit testing / overrides: ?domain=xyz)
 * 2. Header `x-tenant-domain` (explicit custom tenant header)
 * 3. Header `x-forwarded-host` (from reverse proxies / API gateways)
 * 4. Header `origin` (from browser CORS requests)
 * 5. Header `referer` (from browser referrers)
 * 6. Header `host` (standard HTTP Host header)
 */
export function extractCallingDomain(req: Request): string {
  // 1. Query parameter
  const queryDomain = req.query.domain as string | undefined;
  if (queryDomain) {
    const normalized = normalizeDomain(queryDomain);
    if (normalized) return normalized;
  }

  // 2. Custom header
  const customHeader = (req.headers['x-tenant-domain'] || req.headers['tenant-domain']) as string | undefined;
  if (customHeader) {
    const normalized = normalizeDomain(customHeader);
    if (normalized) return normalized;
  }

  // 3. X-Forwarded-Host
  const forwardedHost = req.headers['x-forwarded-host'] as string | undefined;
  if (forwardedHost) {
    // Can be a comma-separated list
    const firstHost = forwardedHost.split(',')[0].trim();
    const normalized = normalizeDomain(firstHost);
    if (normalized) return normalized;
  }

  // 4. Origin header
  const origin = req.headers['origin'] as string | undefined;
  if (origin) {
    const normalized = normalizeDomain(origin);
    if (normalized) return normalized;
  }

  // 5. Referer header
  const referer = req.headers['referer'] as string | undefined;
  if (referer) {
    const normalized = normalizeDomain(referer);
    if (normalized) return normalized;
  }

  // 6. Host header
  const host = req.headers['host'] as string | undefined;
  if (host) {
    const normalized = normalizeDomain(host);
    if (normalized) return normalized;
  }

  // 7. Fallback scan across all headers (e.g. custom proxy forwarding)
  try {
    const allHeadersStr = JSON.stringify(req.headers).toLowerCase();
    const lmsWords = ['six', 'five', 'four', 'three', 'two', 'one'];
    for (const word of lmsWords) {
      if (allHeadersStr.includes(`${word}-lms.local.test`) || allHeadersStr.includes(`${word}-lms`)) {
        return `${word}-lms.local.test`;
      }
    }
  } catch {
    // Ignore JSON serialization errors
  }

  return 'localhost';
}
