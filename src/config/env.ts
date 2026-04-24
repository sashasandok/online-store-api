import { config } from 'dotenv'

config()

function required(key: string, fallback?: string) {
  const v = process.env[key] ?? fallback
  if (!v) throw new Error(`Missing env: ${key}`)
  return v
}

export const env = {
  NODE_ENV: required('NODE_ENV', 'development'),
  PORT: Number(required('PORT', '4000')),
  MONGODB_URI: required(
    'MONGODB_URI',
    'mongodb://127.0.0.1:27017/express5_shop',
  ),
  JWT_SECRET: required('JWT_SECRET', 'dev-secret-change-me'),
  JWT_REFRESH_SECRET: required('JWT_REFRESH_SECRET', 'dev-refresh-secret'),
  JWT_EXPIRES_IN: required('JWT_EXPIRES_IN', '15m'),
  JWT_REFRESH_EXPIRES_IN: required('JWT_REFRESH_EXPIRES_IN', '30d'),

  // Auth cookie separation (admin vs site)
  // If not provided, API will fall back to `refreshToken`.
  ADMIN_REFRESH_COOKIE_NAME: required(
    'ADMIN_REFRESH_COOKIE_NAME',
    'adminRefreshToken',
  ),
  SITE_REFRESH_COOKIE_NAME: required(
    'SITE_REFRESH_COOKIE_NAME',
    'siteRefreshToken',
  ),

  // Comma-separated list of allowed client identifiers: e.g. "admin,site"
  AUTH_CLIENTS: required('AUTH_CLIENTS', 'admin,site'),

  // Cookie security (set SECURE_COOKIES=true in prod behind HTTPS)
  SECURE_COOKIES: required('SECURE_COOKIES', 'false') === 'true',
}
