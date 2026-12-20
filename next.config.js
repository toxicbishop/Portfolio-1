const isStaticExport = process.env.GITHUB_PAGES === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
    ...(isStaticExport
        ? {
              output: 'export',
              basePath,
              assetPrefix: basePath || undefined,
              trailingSlash: true,
              images: {
                  unoptimized: true,
              },
          }
        : {
              async headers() {
                  return [
                      {
                          source: '/(.*)',
                          headers: [
                              {
                                  key: 'X-Frame-Options',
                                  value: 'DENY',
                              },
                              {
                                  key: 'X-Content-Type-Options',
                                  value: 'nosniff',
                              },
                              {
                                  key: 'Referrer-Policy',
                                  value: 'strict-origin-when-cross-origin',
                              },
                              {
                                  key: 'Permissions-Policy',
                                  value: 'camera=(), microphone=(), geolocation=()',
                              },
                          ],
                      },
                  ];
              },
          }),
};

module.exports = nextConfig;
