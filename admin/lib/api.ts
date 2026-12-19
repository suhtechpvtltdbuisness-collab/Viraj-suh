// Server-side only: the admin API key must never reach the browser.
import "server-only";
import { DEMO, demoResponse } from "./demo";

export async function api<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  if (DEMO) return demoResponse(path, init.method) as T;
  const key = process.env.ADMIN_API_KEY;
  if (!key) throw new Error("ADMIN_API_KEY is not set in admin/.env.local");
  const base = (process.env.BACKEND_URL || "http://localhost:4000").replace(/\/$/, "");

  const res = await fetch(`${base}/api/admin${path}`, {
    ...init,
    cache: "no-store",
    headers: { Authorization: `Bearer ${key}`, ...init.headers },
  }).catch(() => {
    throw new Error("Cannot reach the backend. Is it running?");
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.error || `Backend error ${res.status}`);
  return body as T;
}

export const jsonBody = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export function savedContent<T = Record<string, unknown>>(key: string) {
  return api<{ data: T | null; updatedAt: string | null }>(`/content/${key}`);
}
