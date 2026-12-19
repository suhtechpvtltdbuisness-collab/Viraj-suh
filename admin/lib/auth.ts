import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO } from "./demo";
import { SESSION_COOKIE, verifyToken } from "./session";

export async function isSignedIn() {
  return DEMO || verifyToken(cookies().get(SESSION_COOKIE)?.value);
}

/** Call at the top of every page, server action and route that touches data. */
export async function requireAuth() {
  if (!(await isSignedIn())) redirect("/login");
}
