import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "./types";

export const TOKEN_COOKIE = "token";

// Payload of the backend JWT (checked on jwt.io). Note: exp and UserId are strings.
type Claims = { Name: string; Role: Role; UserId: string; GroupId: string; exp: string };

export type Session = { token: string; userId: number; role: Role; name: string };

// Only reads the payload. The signature is checked by the backend on every API call.
function decode(token: string): Claims | null {
  try {
    return JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
  } catch {
    return null;
  }
}

export async function saveToken(token: string) {
  const claims = decode(token);
  (await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: claims ? new Date(Number(claims.exp) * 1000) : undefined,
  });
}

export async function deleteToken() {
  (await cookies()).delete(TOKEN_COOKIE);
}

// cache() = read the cookie once per request, even if many components ask.
export const getSession = cache(async (): Promise<Session | null> => {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  if (!token) return null;

  const claims = decode(token);
  // No expiry check needed here: the cookie expires together with the token (see saveToken),
  // so the browser stops sending it, and the backend rejects expired tokens anyway.
  if (!claims) return null;

  return {
    token,
    userId: Number(claims.UserId),
    role: claims.Role,
    name: claims.Name,
  };
});

// Guard for pages, components and Server Actions. No roles given = any logged-in user.
export async function verifySession(...roles: Role[]): Promise<Session> {
  const session = await getSession();
  if (!session) redirect("/login");
  if (roles.length > 0 && !roles.includes(session.role)) redirect("/");
  return session;
}
