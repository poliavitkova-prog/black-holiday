import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy: the only places the site may load things from.
 * Everything is served from this site (fonts are self-hosted by next/font), so 'self' covers it.
 * The one exception is api.web3forms.com, which the feedback form sends messages to.
 * - 'unsafe-inline' scripts are needed by Next.js without nonces, which would stop the pages
 *   from being static. See node_modules/next/dist/docs/app/guides/content-security-policy.md.
 * - 'unsafe-eval' and the upgrade rule differ in development, where hot reloading needs eval
 *   and the dev server runs on plain http://localhost.
 * - blob: lets the browser hand over the PDF made on your device.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self' https://api.web3forms.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://api.web3forms.com",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Older browsers that don't know frame-ancestors: don't let other sites frame this one.
  { key: "X-Frame-Options", value: "DENY" },
  // Don't let browsers guess file types.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Festival sites see that visitors came from Black Holiday, but not which page.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site never uses these, so nothing on it can ask for them.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Don't tell every visitor which framework the site runs on.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
