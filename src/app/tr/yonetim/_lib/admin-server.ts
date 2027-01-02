import { headers } from "next/headers";

import {
  ADMIN_API_ORIGIN,
  ADMIN_ENDPOINTS,
  parseAdminSession,
  type AdminSession,
} from "./admin-api";

type AdminCookie =
  | "better-auth.session_token"
  | "better-auth.two_factor";

export async function readAdminCookie(
  name: AdminCookie,
): Promise<string | null> {
  const requestHeaders = await headers();

  const matches = (requestHeaders.get("cookie") ?? "")
    .split(";")
    .map((cookie) => cookie.trim())
    .filter((cookie) => cookie.startsWith(`${name}=`));

  if (
    matches.length !== 1 ||
    matches[0].length > 4096 ||
    matches[0].length <= name.length + 1
  ) {
    return null;
  }

  return matches[0];
}

type SessionResult =
  | { kind: "authenticated"; session: AdminSession }
  | { kind: "anonymous" }
  | { kind: "unavailable" };

export async function getServerAdminSession():
  Promise<SessionResult> {
  const cookie = await readAdminCookie(
    "better-auth.session_token",
  );

  if (!cookie) {
    return { kind: "anonymous" };
  }

  try {
    const response = await fetch(
      ADMIN_API_ORIGIN + ADMIN_ENDPOINTS.session,
      {
        headers: {
          Cookie: cookie,
        },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(5000),
      },
    );

    if (response.status === 401) {
      return { kind: "anonymous" };
    }

    if (!response.ok) {
      return { kind: "unavailable" };
    }

    return {
      kind: "authenticated",
      session: parseAdminSession(await response.json()),
    };
  } catch {
    return { kind: "unavailable" };
  }
}
