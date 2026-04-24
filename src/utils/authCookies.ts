import type { Request, Response } from 'express'
import { env } from '../config/env'

export type AuthClient = 'admin' | 'site'

function parseAllowedClients() {
  return new Set(
    env.AUTH_CLIENTS.split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  )
}

export function resolveAuthClient(req: Request): AuthClient {
  // Preferred: explicit client identifier
  const header = (req.header('x-auth-client') ?? '').toLowerCase().trim()
  const query = (req.query.client as string | undefined)?.toLowerCase().trim()
  const c = (header || query) as AuthClient | ''

  const allowed = parseAllowedClients()
  if (c === 'admin' || c === 'site') {
    if (!allowed.has(c)) throw new Error('Auth client is not allowed')
    return c
  }

  // Fallback: if not specified, treat as "site"
  return 'site'
}

export function getRefreshCookieName(client: AuthClient) {
  return client === 'admin'
    ? env.ADMIN_REFRESH_COOKIE_NAME
    : env.SITE_REFRESH_COOKIE_NAME
}

export function setRefreshCookie(
  res: Response,
  client: AuthClient,
  refreshToken: string,
) {
  const name = getRefreshCookieName(client)
  res.cookie(name, refreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.SECURE_COOKIES,
    // IMPORTANT: do not set `domain` => cookie becomes host-only and won't be shared across subdomains
  })
}

export function clearRefreshCookie(res: Response, client: AuthClient) {
  const name = getRefreshCookieName(client)
  res.clearCookie(name)
}

export function readRefreshCookie(req: Request, client: AuthClient) {
  const name = getRefreshCookieName(client)
  return (req.cookies?.[name] as string | undefined) ?? undefined
}
