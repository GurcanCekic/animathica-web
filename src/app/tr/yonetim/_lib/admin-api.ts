export const ADMIN_API_ORIGIN = "http://127.0.0.1:3001";
export const ADMIN_WEB_ORIGIN = "http://127.0.0.1:3000";

export const ADMIN_ROUTES = {
  login: "/tr/yonetim/giris",
  verification: "/tr/yonetim/dogrulama",
  dashboard: "/tr/yonetim",
} as const;

export const ADMIN_ENDPOINTS = {
  login: "/api/auth/sign-in/email",
  verification: "/api/auth/two-factor/verify-totp",
  logout: "/api/auth/sign-out",
  session: "/api/admin/session",
  activity: "/api/admin/session/activity",
} as const;

export interface AdminSession {
  authenticated: true;
  idleExpiresAt: string;
  absoluteExpiresAt: string;
  serverTime: string;
}

export function asRecord(
  value: unknown,
): Record<string, unknown> | null {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    return null;
  }

  return value as Record<string, unknown>;
}

export function parseAdminSession(
  value: unknown,
): AdminSession {
  const data = asRecord(value);

  if (
    !data ||
    data.authenticated !== true ||
    typeof data.idleExpiresAt !== "string" ||
    typeof data.absoluteExpiresAt !== "string" ||
    typeof data.serverTime !== "string"
  ) {
    throw new Error("Invalid session response.");
  }

  const idle = Date.parse(data.idleExpiresAt);
  const absolute = Date.parse(data.absoluteExpiresAt);
  const server = Date.parse(data.serverTime);

  if (
    !Number.isFinite(idle) ||
    !Number.isFinite(absolute) ||
    !Number.isFinite(server) ||
    idle <= server ||
    absolute <= server ||
    idle > absolute
  ) {
    throw new Error("Invalid session expiration.");
  }

  return {
    authenticated: true,
    idleExpiresAt: data.idleExpiresAt,
    absoluteExpiresAt: data.absoluteExpiresAt,
    serverTime: data.serverTime,
  };
}

export class AdminApiError extends Error {
  constructor(public readonly status: number) {
    super("Administration request failed.");
  }
}

export async function requestAdminApi(
  endpoint: keyof typeof ADMIN_ENDPOINTS,
  body?: Record<string, string>,
): Promise<unknown> {
  if (window.location.origin !== ADMIN_WEB_ORIGIN) {
    throw new Error("Invalid administration origin.");
  }

  const response = await fetch(
    ADMIN_API_ORIGIN + ADMIN_ENDPOINTS[endpoint],
    {
      method: body === undefined ? "GET" : "POST",
      credentials: "include",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      ...(body !== undefined
        ? {
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
          }
        : {}),
    },
  );

  if (!response.ok) {
    throw new AdminApiError(response.status);
  }

  return response.json();
}
