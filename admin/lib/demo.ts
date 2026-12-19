// Until ADMIN_API_KEY is set the admin panel only shows its screens: no login,
// no real data, nothing is saved. Setting the key turns this off.
export const DEMO = !process.env.ADMIN_API_KEY;

/** Empty answers for reads; anything that would change data is refused. */
export function demoResponse(path: string, method = "GET"): unknown {
  if (method !== "GET") throw new Error("Demo mode: connect the backend to save changes");
  if (path.startsWith("/content/")) return { data: null, updatedAt: null };
  if (path.startsWith("/leads/")) return [];
  if (path.startsWith("/pulse")) return path.includes("?q=") ? { hits: [] } : { counts: {} };
  return null;
}
