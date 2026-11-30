import "server-only";
import { getSession } from "./session";

const API_URL = process.env.API_URL ?? "https://assignment2.swafe.dk";

// All backend calls go through here, so the token is added in one place.
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const session = await getSession();

  const res = await fetch(`${API_URL}/api${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(session && { Authorization: `Bearer ${session.token}` }),
      ...init.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`${init.method ?? "GET"} ${path} failed with ${res.status}`);
  }

  // Some endpoints answer 200 with an empty body.
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
