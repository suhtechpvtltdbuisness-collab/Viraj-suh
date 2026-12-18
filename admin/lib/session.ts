// Signed, expiring session cookie. Uses Web Crypto so it also runs in middleware.
export const SESSION_COOKIE = "vj_admin";
export const SESSION_SECONDS = 60 * 60 * 12;

async function sign(value: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  // Including the password means changing it signs everyone out.
  const data = new TextEncoder().encode(`${value}.${process.env.ADMIN_PASSWORD}`);
  const mac = await crypto.subtle.sign("HMAC", key, data);
  return Array.from(new Uint8Array(mac), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function createToken() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  const mac = await sign(expires);
  return mac ? `${expires}.${mac}` : null;
}

export async function verifyToken(token: string | undefined) {
  if (!token) return false;
  const [expires, mac] = token.split(".");
  if (!mac || !(Number(expires) > Date.now())) return false;
  const expected = await sign(expires);
  if (!expected || expected.length !== mac.length) return false;
  let diff = 0;
  for (let i = 0; i < mac.length; i++) diff |= mac.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}
