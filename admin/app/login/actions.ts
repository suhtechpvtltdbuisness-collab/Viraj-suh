"use server";

import { createHash, timingSafeEqual } from "crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createToken, SESSION_COOKIE, SESSION_SECONDS } from "@/lib/session";

const attempts = new Map<string, { count: number; resetAt: number }>();
const hash = (value: string) => createHash("sha256").update(value).digest();

export async function login(_: { error: string }, form: FormData) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  // Short passwords are allowed for local development only.
  const minLength = process.env.NODE_ENV === "production" ? 10 : 1;
  if (!email || !password || password.length < minLength || (process.env.ADMIN_SESSION_SECRET?.length ?? 0) < 32) {
    return { error: "Set ADMIN_EMAIL, ADMIN_PASSWORD (10+ characters) and ADMIN_SESSION_SECRET (32+) in admin/.env.local." };
  }

  const ip = headers().get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  let entry = attempts.get(ip);
  if (!entry || entry.resetAt < now) entry = { count: 0, resetAt: now + 15 * 60_000 };
  if (entry.count >= 8) return { error: "Too many attempts. Try again in 15 minutes." };

  // Both are always compared, so timing does not reveal which one was wrong.
  const emailOk = timingSafeEqual(hash(String(form.get("email") ?? "").trim().toLowerCase()), hash(email));
  const passwordOk = timingSafeEqual(hash(String(form.get("password") ?? "")), hash(password));
  if (!emailOk || !passwordOk) {
    attempts.set(ip, { ...entry, count: entry.count + 1 });
    return { error: "Wrong email or password." };
  }

  attempts.delete(ip);
  cookies().set(SESSION_COOKIE, (await createToken())!, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_SECONDS,
    path: "/",
  });
  redirect("/");
}

export async function logout() {
  cookies().delete(SESSION_COOKIE);
  redirect("/login");
}
