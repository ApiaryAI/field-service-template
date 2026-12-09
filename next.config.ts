import { IS_TEMPLATE_DEMO } from './lib/demo';
import type { NextConfig } from 'next';
import { withBotId } from 'botid/next/config';
import { site } from './content/site';
const posthogRegion = process.env.NEXT_PUBLIC_POSTHOG_REGION === 'eu' ? 'eu' : 'us';
// The website's one address is `url` in content/site.ts. Its other spelling (with or without www) sends visitors there.
const siteHost = new URL(site.url).host;
const otherHost = siteHost.startsWith('www.') ? siteHost.slice(4) : `www.${siteHost}`;
const hostPattern = (host: string) => host.replace(/[.]/g, '\\.');
// Pages remain pre-rendered; the enquiry POST needs a Vercel server function.
const config: NextConfig = {
  turbopack: { root: __dirname },
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    const has = [{ type: 'host' as const, value: hostPattern(otherHost) }];
    return [
      // Memberships and insurance used to be pages of their own; both are now groups on the Licences page.
      { source: '/about/memberships', destination: '/about/licences/#memberships', permanent: true },
      { source: '/about/insurance', destination: '/about/licences/#insurance', permanent: true },
      // Pages keep their closing slash, so the visitor is sent on once, not twice.
      { source: '/:path((?:[^/]+/)*[^/.]+)', has, destination: `${site.url}/:path/`, permanent: true },
      { source: '/:path*', has, destination: `${site.url}/:path*`, permanent: true },
    ];
  },
  // The host's own spare address (name.vercel.app) shows the same pages; keep that copy out of search results.
  async headers() {
    if (IS_TEMPLATE_DEMO) return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
    if (siteHost.endsWith('.vercel.app')) return [];
    return [{ source: '/:path*', has: [{ type: 'host', value: '.*\\.vercel\\.app' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
  // Serves PostHog through this domain so tracking blockers drop fewer events.
  // Keep the path in sync with posthogProxyPath in lib/tracking.ts.
  async rewrites() {
    return [
      { source: '/ingest/static/:path*', destination: `https://${posthogRegion}-assets.i.posthog.com/static/:path*` },
      { source: '/ingest/array/:path*', destination: `https://${posthogRegion}-assets.i.posthog.com/array/:path*` },
      { source: '/ingest/:path*', destination: `https://${posthogRegion}.i.posthog.com/:path*` },
    ];
  },
};
export default IS_TEMPLATE_DEMO ? config : withBotId(config);
