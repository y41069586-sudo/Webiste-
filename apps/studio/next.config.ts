import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

const here = path.dirname(fileURLToPath(import.meta.url));

// Statischer Export: läuft auf jedem CDN (Netlify, Cloudflare), keine Serverfunktion, kein Kaltstart.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: true },
  turbopack: { root: path.join(here, '../../') },
  transpilePackages: ['three'],
};

export default nextConfig;
